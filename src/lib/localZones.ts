// Cidades até 50 km DE ESTRADA de Congonhal-MG (rota de carro no OpenStreetMap/OSRM, centro a centro)
// e suas faixas de CEP (Correios). km = distância até o centro da cidade (usada quando o endereço exato não é encontrado).
export type Zone = { city: string; km: number; lat: number; lon: number; from: string; to: string };
export const ORIGIN = { lat: -22.1488, lon: -46.043 }; // centro de Congonhal (troque em Configurações → "Coordenadas da loja")
export const ZONES: Zone[] = [
  { city: "Congonhal", km: 0, lat: -22.1488, lon: -46.043, from: '37584000', to: '37585999' },
  { city: "Pouso Alegre", km: 17, lat: -22.2266, lon: -45.9389, from: '37550001', to: '37562999' },
  { city: "Senador José Bento", km: 20, lat: -22.1633, lon: -46.1792, from: '37586000', to: '37587999' },
  { city: "Borda da Mata", km: 23, lat: -22.2707, lon: -46.1653, from: '37564000', to: '37565999' },
  { city: "Ipuiúna", km: 25, lat: -22.1013, lon: -46.1915, from: '37588000', to: '37588999' },
  { city: "Espírito Santo do Dourado", km: 31, lat: -22.0454, lon: -45.9548, from: '37566000', to: '37566999' },
  { city: "Silvianópolis", km: 36, lat: -22.0274, lon: -45.8385, from: '37589000', to: '37589999' },
  { city: "Tocos do Moji", km: 40, lat: -22.3698, lon: -46.0971, from: '37563000', to: '37563999' },
  { city: "Inconfidentes", km: 44, lat: -22.3136, lon: -46.3264, from: '37576000', to: '37577999' },
  { city: "Santa Rita do Sapucaí", km: 45, lat: -22.2461, lon: -45.7034, from: '37540000', to: '37541999' },
  { city: "Santa Rita de Caldas", km: 45, lat: -22.0292, lon: -46.3385, from: '37775000', to: '37779999' },
  { city: "São João da Mata", km: 46, lat: -21.928, lon: -45.9297, from: '37568000', to: '37569999' },
  { city: "Cachoeira de Minas", km: 48, lat: -22.3511, lon: -45.7809, from: '37545000', to: '37547999' },
  { city: "São Sebastião da Bela Vista", km: 48, lat: -22.1583, lon: -45.7546, from: '37567000', to: '37567999' },
];
export function findZone(cep: string): Zone | null {
  const c = cep.replace(/\D/g, '');
  if (c.length !== 8) return null;
  return ZONES.find((z) => c >= z.from && c <= z.to) ?? null;
}
