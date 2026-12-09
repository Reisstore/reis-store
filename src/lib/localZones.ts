// Cidades até 50 km DE ESTRADA de Congonhal-MG (rota de carro calculada no OpenStreetMap/OSRM, centro a centro)
// e suas faixas de CEP (Correios). Usado na entrega própria da Reis Store; km também define o frete (R$/km).
export type Zone = { city: string; km: number; from: string; to: string };
export const ZONES: Zone[] = [
  { city: "Congonhal", km: 0, from: '37584000', to: '37585999' },
  { city: "Pouso Alegre", km: 17, from: '37550001', to: '37562999' },
  { city: "Senador José Bento", km: 20, from: '37586000', to: '37587999' },
  { city: "Borda da Mata", km: 23, from: '37564000', to: '37565999' },
  { city: "Ipuiúna", km: 25, from: '37588000', to: '37588999' },
  { city: "Espírito Santo do Dourado", km: 31, from: '37566000', to: '37566999' },
  { city: "Silvianópolis", km: 36, from: '37589000', to: '37589999' },
  { city: "Tocos do Moji", km: 40, from: '37563000', to: '37563999' },
  { city: "Inconfidentes", km: 44, from: '37576000', to: '37577999' },
  { city: "Santa Rita do Sapucaí", km: 45, from: '37540000', to: '37541999' },
  { city: "Santa Rita de Caldas", km: 45, from: '37775000', to: '37779999' },
  { city: "São João da Mata", km: 46, from: '37568000', to: '37569999' },
  { city: "Cachoeira de Minas", km: 48, from: '37545000', to: '37547999' },
  { city: "São Sebastião da Bela Vista", km: 48, from: '37567000', to: '37567999' },
];
export function findZone(cep: string): Zone | null {
  const c = cep.replace(/\D/g, '');
  if (c.length !== 8) return null;
  return ZONES.find((z) => c >= z.from && c <= z.to) ?? null;
}
