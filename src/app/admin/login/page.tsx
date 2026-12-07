import { login, setupPassword } from '../actions';
import { hasPassword } from '@/lib/auth';

const ERROS: Record<string, string> = { '1': 'Senha incorreta.', curta: 'A senha precisa ter pelo menos 8 caracteres.', diferente: 'As duas senhas não são iguais.' };

export default async function Login({ searchParams }: { searchParams: { erro?: string } }) {
  const erro = searchParams.erro ? ERROS[searchParams.erro] : null;
  if (!(await hasPassword())) {
    return (
      <form action={setupPassword} className="mx-auto mt-16 max-w-sm space-y-4">
        <h1 className="text-xl font-extrabold">Criar senha do painel</h1>
        <p className="text-sm text-mute">Primeiro acesso: escolha a senha que vai usar para entrar no painel da loja.</p>
        <input type="password" name="password" placeholder="Nova senha (mín. 8 caracteres)" className="input" required minLength={8} autoFocus autoComplete="new-password" />
        <input type="password" name="confirm" placeholder="Repita a senha" className="input" required minLength={8} autoComplete="new-password" />
        {erro && <p className="text-sm text-red-400">{erro}</p>}
        <button className="btn-gold w-full">Criar senha e entrar</button>
      </form>
    );
  }
  return (
    <form action={login} className="mx-auto mt-16 max-w-sm space-y-4">
      <h1 className="text-xl font-extrabold">Entrar no painel</h1>
      <input type="password" name="password" placeholder="Senha" className="input" required autoFocus autoComplete="current-password" />
      {erro && <p className="text-sm text-red-400">{erro}</p>}
      <button className="btn-gold w-full">Entrar</button>
    </form>
  );
}
