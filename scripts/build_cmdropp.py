#!/usr/bin/env python3
"""Monta a migration de cadastro dos tênis casuais novos da CM Dropp (Lasthub) e baixa as fotos.

Entrada: JSON {idx: {name, url, sizes[], imgs[], drop}} lido do catálogo público.
Saída: netlify/database/migrations/<ts>_tenis_cm_dropp.sql + public/images/<handle>-<n>.webp + CSV de revisão.
Regra de preço (a mesma dos tênis atuais): (custo DROP + R$25) x 1,927, no X9,90 mais próximo, piso R$ 249,90.
"""
import csv, json, math, random, re, string, sys, unicodedata, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC, MIG, CSV_OUT = sys.argv[1], sys.argv[2], sys.argv[3]
MAX_IMGS = 5
import os
PAPETE = os.environ.get('PAPETE') == '1'
STOCK = 5

def slug(s):
    s = unicodedata.normalize('NFD', s).encode('ascii', 'ignore').decode().lower()
    return re.sub(r'[^a-z0-9]+', '-', s).strip('-')

def price(cost):
    v = (cost + 25) * 1.927
    p = round((v - 9.9) / 10) * 10 + 9.9
    return max(249.90, round(p, 2))

SUFFIX = r'\b(luxo|prime|premium|nacional|vietn[aã]|1º linha|\(especial\)|legitimo|legítimo|ncaional)\b'
FIX = {'Sb': 'SB', 'bb': 'BB', 'Bb': 'BB', 'Fórum': 'Forum', 'Ultrarranger': 'Ultrarange', 'Whitte': 'White', 'Cafê': 'Café', 'Larana': 'Laranja'}

def clean(n):
    n = re.sub(r'\s+', ' ', n).strip()
    couro = bool(re.search(r'couro', n, re.I))
    n = re.sub(SUFFIX, '', n, flags=re.I)
    n = re.sub(r'\bcouro\b', '', n, flags=re.I)
    n = re.sub(r'^Tenis\s+', '', n, flags=re.I)
    n = re.sub(r'Air Force Af1', 'Air Force 1', n)
    n = re.sub(r'\s+', ' ', n).strip()
    words = [FIX.get(w, w) for w in n.split(' ')]
    words = [w[0].upper() + w[1:] if w.islower() and len(w) > 2 else w for w in words]
    n = ' '.join(words)
    if couro: n += ' Couro'
    n = re.sub(r'^Adidas Samba Jane Flat', 'Rasteira Adidas Samba Jane', n)
    n = re.sub(r'^Adidas Samba Mulle', 'Mule Adidas Samba', n)
    n = re.sub(r'^Slide Papete', 'Papete Slide', n)
    return n if n.split(' ')[0] in ('Sapatênis', 'Papete', 'Rasteira', 'Mule') else 'Tênis ' + n

BRANDS = [('New Balance', 'calcados/new-balance', 'New Balance'), ('Adidas', 'calcados/adidas', 'Adidas'), ('Nike', 'calcados/nike', 'Nike'),
          ('Vans', 'calcados/vans', 'Vans'), ('Puma', 'calcados/puma', 'Puma'), ('Asics', 'calcados/asics', 'Asics'), ('Hugo Boss', 'calcados/hugo-boss', 'Hugo Boss'), ('Lacoste', 'calcados/lacoste', 'Lacoste'), ('Miu Miu', 'calcados/papetes-e-rasteiras', 'Miu Miu')]
SUBCAT = [(r'Samba OG', 'calcados/adidas/samba-og'), (r'Campus 00s', 'calcados/adidas/campus-00s'), (r'Gazelle', 'calcados/adidas/gazelle'),
          (r'SL 72', 'calcados/adidas/sl-72'), (r'Air Force', 'calcados/nike/air-force-1'), (r'Dunk', 'calcados/nike/dunk-low'), (r'Court Vision', 'calcados/nike/nike-court')]

# (padrão, modelo, frase de abertura) — texto próprio, sem prometer material que o fornecedor não informa
MODELS = [
    (r'Samba Jane', 'Samba Jane', 'é a rasteira inspirada no Samba: bico arredondado, tira no peito do pé e o visual clássico da linha.'),
    (r'Mule Adidas Samba', 'Samba Mule', 'é o Samba em versão mule, aberto atrás: calça e tira em segundos, com o visual clássico da linha.'),
    (r'Papete Slide', 'Slide', 'é a papete slide de tira larga, confortável para o dia a dia e o fim de semana.'),
    (r'Papete Miu Miu', 'Papete', 'é a papete de tiras com visual leve e moderno, para o dia a dia e o fim de semana.'),
    (r'Samba XLG', 'Samba XLG', 'é a versão de sola alta do Samba: o mesmo perfil clássico com plataforma mais encorpada.'),
    (r'Samba OG', 'Samba OG', 'é um dos tênis mais icônicos de todos os tempos: perfil baixo, biqueira marcante e a clássica sola de borracha.'),
    (r'Sambae Tricot', 'Sambae Tricot', 'traz o visual do Samba com plataforma leve e cabedal em tricô, confortável para o dia todo.'),
    (r'Sambae', 'Sambae', 'é a releitura do Samba com plataforma, visual retrô e muito estilo.'),
    (r'Spezial', 'Spezial', 'é o clássico de quadra indoor dos anos 70, com perfil baixo e visual retrô que virou ícone do lifestyle.'),
    (r'Campus 00s', 'Campus 00s', 'é o clássico de skate dos anos 2000 com cabedal robusto e língua acolchoada.'),
    (r'Gazelle', 'Gazelle', 'é o clássico de perfil baixo da Adidas, elegante e fácil de combinar.'),
    (r'SL 72', 'SL 72', 'é o runner retrô dos anos 70 com perfil fino e visual vintage.'),
    (r'Forum Low', 'Forum Low', 'é o clássico de basquete dos anos 80 em versão cano baixo, com a tira no tornozelo.'),
    (r'Advanced', 'Advanced', 'é um tênis de inspiração skate, simples e versátil para o dia a dia.'),
    (r'Grand Court', 'Grand Court', 'é um tênis de inspiração tênis de quadra, limpo e fácil de combinar.'),
    (r'Retro Rex', 'Retro Rex', 'tem visual retrô e perfil baixo, fácil de usar no dia a dia.'),
    (r'Air Force', 'Air Force 1', 'é um dos tênis mais vendidos da história: cano baixo, solado encorpado e visual atemporal.'),
    (r'Dunk Twist', 'Dunk Twist', 'é uma variação do Dunk com cabedal diferenciado e o perfil de cano baixo que todo mundo conhece.'),
    (r'Dunk', 'Dunk Low', 'é o clássico de basquete dos anos 80 que virou ícone do skate e do streetwear.'),
    (r'Platom', 'SB Platom', 'tem perfil baixo e solado com plataforma, visual casual de inspiração skate.'),
    (r'Jordan', 'Air Jordan Low', 'é o clássico de basquete em versão cano baixo, um dos modelos mais desejados do streetwear.'),
    (r'Court Vision', 'Court Vision', 'é o tênis de inspiração basquete anos 80 com sola alta e visual limpo.'),
    (r'Bailleli', 'Bailleli', 'é um tênis de visual moderno e perfil baixo.'),
    (r'9060', '9060', 'é o tênis de inspiração running dos anos 2000 com solado robusto em camadas, o mais desejado da New Balance.'),
    (r'\b530\b', '530', 'é o runner retrô dos anos 2000 com visual tecnológico e muito conforto.'),
    (r'204L', '204L', 'é um modelo de perfil baixo com visual retrô e acabamento refinado.'),
    (r'Abzorb', 'Retro Abzorb', 'é um tênis de visual retrô com amortecimento confortável.'),
    (r'Hylane', 'Hylane', 'é o tênis de solado robusto da Vans, com visual chunky e cano baixo.'),
    (r'Upland', 'Upland', 'é um modelo de visual retrô e solado encorpado, com a identidade da Vans.'),
    (r'Old Skool', 'Old Skool', 'é o clássico de skate com a faixa lateral mais famosa do mundo.'),
    (r'Era', 'Era', 'é um dos modelos mais tradicionais da Vans, cano baixo e visual simples.'),
    (r'Ultrarange', 'Ultrarange', 'tem cabedal leve e solado macio, feito para conforto no dia a dia.'),
    (r'Neo 2\.0', 'Neo 2.0', 'tem visual moderno, solado macio e cabedal leve.'),
    (r'Park', 'Park', 'é um tênis de perfil baixo e visual limpo, fácil de combinar.'),
    (r'Gel Lyte', 'Gel Lyte', 'é o clássico runner retrô dos anos 90 que virou ícone do lifestyle.'),
    (r'Sapatênis', 'Sapatênis', 'une o conforto do tênis com o visual mais arrumado do sapato.'),
]

def model_of(n):
    for pat, m, intro in MODELS:
        if re.search(pat, n): return m, intro
    return '', 'é um tênis casual versátil para o dia a dia.'

def brand_of(n):
    for b, path, label in BRANDS:
        if b in n: return label, path
    return '', 'calcados'

def color_of(n, brand, model):
    c = n.replace('Sapatênis', '').replace('Tênis', '').replace(brand, '')
    for w in ['Air Force 1', 'Air Jordan Low', 'Air Force 07 PRM 2', 'SB Low Pro', 'SB Low', 'Dunk Low', 'Dunk', 'SB', 'Low', model, 'Couro']:
        if w: c = c.replace(w, ' ')
    return re.sub(r'\s+', ' ', c).strip() or '—'

def desc(name, brand, model, intro, color, sizes, couro):
    tam = ', '.join(sizes)
    li = [f'<li><strong>Marca:</strong> {brand}</li>' if brand else '', f'<li><strong>Modelo:</strong> {model}</li>' if model else '',
          f'<li><strong>Cor:</strong> {color}</li>', '<li><strong>Material:</strong> couro</li>' if couro else '',
          f'<li><strong>Tamanhos:</strong> {tam} (numeração brasileira)</li>', '<li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li>']
    return (f'<p>O <strong>{name}</strong> {intro}</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p>'
            f'<ul>{"".join(x for x in li if x)}</ul>'
            '<p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? '
            'Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>')

q = lambda s: "'" + str(s).replace("'", "''") + "'"

def main():
    det = json.load(open(SRC))
    random.seed(20261210)
    out, rows, seen = [], [], set()
    imgdir = ROOT / 'public' / 'images'
    for k in sorted(det, key=int):
        d = det[k]
        if not d.get('sizes') or not d.get('imgs'): continue
        cost = float(d['drop'].replace('.', '').replace(',', '.'))
        name = clean(d['name'])
        if name in seen: continue
        seen.add(name)
        brand, bpath = brand_of(name)
        model, intro = model_of(name)
        couro = name.endswith(' Couro')
        color = color_of(name, brand, model)
        sizes = sorted(set(d['sizes']), key=int)
        handle = slug(name) + '-' + ''.join(random.choices(string.ascii_lowercase + string.digits, k=5))
        imgs = []
        for i, u in enumerate(d['imgs'][:MAX_IMGS]):
            fn = f'{handle}-{i}.webp'
            dest = imgdir / fn
            if not dest.exists():
                req = urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0'})
                dest.write_bytes(urllib.request.urlopen(req, timeout=30).read())
            imgs.append('/images/' + fn)
        pr = price(cost)
        if PAPETE: cats = ['calcados', 'calcados/papetes-e-rasteiras', bpath] + [p for pat, p in SUBCAT if re.search(pat, name) and p.startswith(bpath)]
        else: cats = ['calcados', bpath] + [p for pat, p in SUBCAT if re.search(pat, name) and p.startswith(bpath)]
        cats = list(dict.fromkeys(cats))
        rng = f'{sizes[0]} ao {sizes[-1]}'
        seo_t = f'{name} | Tam. {rng} | Reis Store'
        seo_d = f'{name}: 15% off no Pix ou até 12x sem juros. Tamanhos {rng} e envio para todo o Brasil. Reis Store.'
        out.append(f"""WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ({q(handle)}, {q(name)}, {q(desc(name, brand, model, intro, color, sizes, couro))}, {q(seo_t)}, {q(seo_d)}, {pr:.2f}, {cost:.2f}, true,
          ARRAY[{', '.join(q(x) for x in imgs)}]::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, {STOCK}, s.pos FROM p, (VALUES {', '.join(f"({q(s)},{i})" for i, s in enumerate(sizes))}) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ({', '.join(q(c) for c in cats)});
""")
        rows.append([name, d['name'].strip(), f'{cost:.2f}'.replace('.', ','), f'{pr:.2f}'.replace('.', ','), rng, len(imgs), ' > '.join(cats[1:])])
    head = """-- Tênis casuais novos da CM Dropp (catálogo Lasthub, leitura de 10/12/2026). Estoque 5 por tamanho (a CM Dropp não informa estoque).
-- Preço = (custo DROP + R$25) x 1,927 no X9,90 mais próximo, piso R$ 249,90 (mesma regra dos tênis atuais).
INSERT INTO "Category" (name, path, "parentId", position, visible)
SELECT v.name, v.path, (SELECT id FROM "Category" WHERE path = 'calcados'), 50, true
FROM (VALUES ('Puma', 'calcados/puma'), ('Asics', 'calcados/asics')) AS v(name, path)
ON CONFLICT (path) DO NOTHING;

-- Esportivos saem do site (só ficam ocultos, nada é apagado)
UPDATE "Product" SET published = false, "updatedAt" = now()
WHERE name LIKE 'Tênis Adidas Adizero Adios Pro 04%' OR name LIKE 'Tênis Adidas Adizero Evo SL Knit%';

-- Samba OG Bordô voltou ao catálogo da CM Dropp
UPDATE "Variant" SET stock = 5 WHERE stock = 0 AND "productId" IN (SELECT id FROM "Product" WHERE name = 'Tênis Adidas Samba OG Bordô');

"""
    if PAPETE:
        head = """-- Papetes e rasteiras da CM Dropp (catálogo Lasthub, leitura de 10/12/2026). Estoque 5 por tamanho.
-- Preço = (custo DROP + R$25) x 1,927 no X9,90 mais próximo.
INSERT INTO "Category" (name, path, "parentId", position, visible)
VALUES ('Papetes e Rasteiras', 'calcados/papetes-e-rasteiras', (SELECT id FROM "Category" WHERE path = 'calcados'), 60, true)
ON CONFLICT (path) DO NOTHING;

"""
    Path(MIG).write_text(head + '\n'.join(out))
    with open(CSV_OUT, 'w', newline='', encoding='utf-8-sig') as f:
        w = csv.writer(f, delimiter=';')
        w.writerow(['Nome no site', 'Nome na CM Dropp', 'Custo DROP', 'Preço no site', 'Tamanhos', 'Fotos', 'Categoria'])
        w.writerows(rows)
    print(len(rows), 'produtos')

main()
