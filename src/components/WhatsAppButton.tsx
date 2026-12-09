import { SITE } from '@/lib/config';
export default function WhatsAppButton() {
  return (
    <a href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent('Olá! Vim pelo site da Reis Store.')}`} target="_blank" rel="noopener"
      className="fixed bottom-[76px] right-4 z-40 grid h-[46px] w-[46px] place-items-center rounded-full bg-[#4dc247] shadow-[0_2px_8px_rgba(0,0,0,.25)] transition hover:scale-105 md:right-5" aria-label="WhatsApp">
      <svg width="26" height="26" viewBox="0 0 24 24" fill="#fff"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.8 14.2c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.1-1.9-.1-.4-.1-1-.3-1.7-.6-3-1.3-4.9-4.3-5.1-4.5-.1-.2-1.2-1.6-1.2-3s.8-2.2 1-2.5c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.3.5-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.6 2.1 1.1 1 2 1.3 2.3 1.4.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.5.3.1.2.1.7-.1 1.4Z"/></svg>
    </a>
  );
}
