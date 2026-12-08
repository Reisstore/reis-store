export default function AdBar({ messages }: { messages: string[] }) {
  if (!messages.length) return null;
  const row = messages.join('     ');
  return (
    <div className="overflow-hidden whitespace-nowrap bg-black py-2.5 text-[13px] font-medium tracking-wide text-white md:text-sm">
      <div className="marquee inline-flex">
        {[0, 1, 2, 3].map((k) => <span key={k} className="px-8" aria-hidden={k > 0}>{row}</span>)}
      </div>
    </div>
  );
}
