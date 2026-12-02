'use client';
import { usePathname, useRouter } from 'next/navigation';
export default function SortSelect({ value }: { value: string }) {
  const router = useRouter(); const path = usePathname();
  return (
    <select value={value} onChange={(e) => router.push(`${path}?ordem=${e.target.value}`)} className="rounded-lg border border-line bg-panel px-3 py-2 text-xs text-cream">
      <option value="relevancia">Destaques</option>
      <option value="novos">Novidades</option>
      <option value="menor">Menor preço</option>
      <option value="maior">Maior preço</option>
    </select>
  );
}
