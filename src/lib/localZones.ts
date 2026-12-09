// Cidades num raio de 50 km de Congonhal-MG (distância em linha reta entre os centros) e suas faixas de CEP (Correios).
// Usado na entrega própria da Reis Store.
export type Zone = { city: string; km: number; from: string; to: string };
export const ZONES: Zone[] = [
  { city: "Congonhal", km: 0, from: '37584000', to: '37585999' },
  { city: "Pouso Alegre", km: 14, from: '37550001', to: '37562999' },
  { city: "Senador José Bento", km: 14, from: '37586000', to: '37587999' },
  { city: "Espírito Santo do Dourado", km: 15, from: '37566000', to: '37566999' },
  { city: "Ipuiúna", km: 16, from: '37588000', to: '37588999' },
  { city: "Borda da Mata", km: 18, from: '37564000', to: '37565999' },
  { city: "Silvianópolis", km: 25, from: '37589000', to: '37589999' },
  { city: "Tocos do Moji", km: 25, from: '37563000', to: '37563999' },
  { city: "São João da Mata", km: 27, from: '37568000', to: '37569999' },
  { city: "São Sebastião da Bela Vista", km: 30, from: '37567000', to: '37567999' },
  { city: "Santa Rita de Caldas", km: 33, from: '37775000', to: '37779999' },
  { city: "Estiva", km: 34, from: '37542000', to: '37544999' },
  { city: "Inconfidentes", km: 34, from: '37576000', to: '37577999' },
  { city: "Cachoeira de Minas", km: 35, from: '37545000', to: '37547999' },
  { city: "Santa Rita do Sapucaí", km: 37, from: '37540000', to: '37541999' },
  { city: "Ouro Fino", km: 37, from: '37570000', to: '37575999' },
  { city: "Bom Repouso", km: 37, from: '37610000', to: '37614999' },
  { city: "Careaçu", km: 38, from: '37582000', to: '37583999' },
  { city: "Conceição dos Ouros", km: 38, from: '37548000', to: '37548999' },
  { city: "Turvolândia", km: 41, from: '37496000', to: '37497999' },
  { city: "Ibitiúra de Minas", km: 42, from: '37790000', to: '37794999' },
  { city: "Poço Fundo", km: 42, from: '37757000', to: '37759999' },
  { city: "Caldas", km: 44, from: '37780000', to: '37789999' },
  { city: "Bueno Brandão", km: 45, from: '37578000', to: '37579999' },
  { city: "Consolação", km: 46, from: '37670000', to: '37679999' },
  { city: "Carvalhópolis", km: 47, from: '37760000', to: '37774999' },
];
export function findZone(cep: string): Zone | null {
  const c = cep.replace(/\D/g, '');
  if (c.length !== 8) return null;
  return ZONES.find((z) => c >= z.from && c <= z.to) ?? null;
}
