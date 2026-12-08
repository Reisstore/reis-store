-- Pagamentos e origem do frete informados pelo Edson em 08/12/2026.
-- ON CONFLICT DO NOTHING: se já tiver sido salvo pelo painel, o painel vale.
INSERT INTO "Setting" ("key", "value") VALUES
  ('nubank_chave', '58602732000131'),
  ('nubank_tipo', 'cnpj'),
  ('nubank_nome', 'REIS STORE'),
  ('nubank_cidade', 'CONGONHAL'),
  ('pix_razao_social', '58.602.732 ÍTALO REIS BARBOSA SOBREIRO'),
  ('gateway_pix', 'nubank'),
  ('infinitepay_handle', 'reisstore_mg'),
  ('gateway_cartao', 'infinitepay'),
  ('origem_cep', '37584000')
ON CONFLICT ("key") DO NOTHING;
