import { login } from '../actions';
export default function Login({ searchParams }: { searchParams: { erro?: string } }) {
  return (
    <form action={login} className="mx-auto mt-16 max-w-sm space-y-4">
      <h1 className="text-xl font-extrabold">Entrar no painel</h1>
      <input type="password" name="password" placeholder="Senha" className="input" required autoFocus />
      {searchParams.erro && <p className="text-sm text-red-400">Senha incorreta.</p>}
      <button className="btn-gold w-full">Entrar</button>
    </form>
  );
}
