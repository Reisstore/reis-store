import Link from 'next/link';
export default function Crumbs({ items }: { items: { name: string; href?: string }[] }) {
  return (
    <nav className="text-[12px] md:text-[13px]" aria-label="Você está em">
      {items.map((c, i) => (
        <span key={i}>{i > 0 && <span className="mx-1.5">.</span>}{c.href ? <Link href={c.href} className="hover:opacity-60">{c.name}</Link> : <span>{c.name}</span>}</span>
      ))}
    </nav>
  );
}

