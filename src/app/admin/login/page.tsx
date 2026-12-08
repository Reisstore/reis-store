import PasswordInput from '@/components/PasswordInput';
import { login, setupPassword } from '../actions';
import { hasPassword } from '@/lib/auth';

const ERROS: Record<string, string> = { '1': 'Senha incorreta.', curta: 'A senha precisa ter pelo menos 8 caracteres.', diferente: 'As duas senhas não são iguais.' };

export default async function Login({ searchParams }: { searchParams: { erro?: string } }) {
  const erro = searchParams.erro ? ERROS[searchParams.erro] : null;
  if (!(await hasPassword())) {
    return (
      <form action={setupPassword} className="card mx-auto mt-16 max-w-sm space-y-4 !p-6">
        <div className="mb-2 flex justify-center"><span className="grid h-12 w-12 place-items-center rounded-lg bg-black"><img src="/logo.png" alt="Reis Store" className="h-9" /></span></div>
        <h1 className="text-center text-[20px] font-semibold">Criar senha do painel</h1>
        <p className="text-sm text-mute">Primeiro acesso: escolha a senha que vai usar para entrar no painel da loja.</p>
        <PasswordInput name="password" placeholder="Nova senha (mín. 8 caracteres)" required minLength={8} autoFocus autoComplete="new-password" />
        <PasswordInput name="confirm" placeholder="Repita a senha" required minLength={8} autoComplete="new-password" />
        {erro && <p className="text-sm text-[#b42318]">{erro}</p>}
        <button className="btn-gold w-full">Criar senha e entrar</button>
      </form>
    );
  }
  return (
    <form action={login} className="card mx-auto mt-16 max-w-sm space-y-4 !p-6">
      <div className="mb-2 flex justify-center"><span className="grid h-12 w-12 place-items-center rounded-lg bg-black"><img src="/logo.png" alt="Reis Store" className="h-9" /></span></div>
        <h1 className="text-center text-[20px] font-semibold">Entrar no painel</h1>
      <PasswordInput name="password" placeholder="Senha" required autoFocus autoComplete="current-password" />
      {erro && <p className="text-sm text-[#b42318]">{erro}</p>}
      <button className="btn-gold w-full">Entrar</button>
    </form>
  );
}
