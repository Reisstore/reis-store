// Marcas das formas de pagamento desenhadas de forma simples (sem copiar logotipos).
export const PixMark = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-label="Pix"><path fill="#32bcad" d="M12 2.2 21.8 12 12 21.8 2.2 12z" opacity=".18" /><path fill="none" stroke="#32bcad" strokeWidth="2.2" strokeLinejoin="round" d="M7 9.5 9.6 7a3.4 3.4 0 0 1 4.8 0L17 9.5M7 14.5 9.6 17a3.4 3.4 0 0 0 4.8 0l2.6-2.5M4.5 12h3l2-2a3.4 3.4 0 0 1 5 0l2 2h3" /></svg>
);
export const NuMark = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#820ad1" strokeWidth="1.8" strokeLinejoin="round" aria-label="NuPay"><rect x="3" y="6" width="18" height="13" rx="2.5" /><path d="M3 10h13.5a1.5 1.5 0 0 1 1.5 1.5v2a1.5 1.5 0 0 1-1.5 1.5H21" /><path d="M6 6l9-3 1.5 3" /></svg>
);
export const CardMark = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-label="Cartão"><rect x="3" y="6" width="18" height="12" rx="2" /><path d="M3 10h18M7 15h3" /></svg>
);
