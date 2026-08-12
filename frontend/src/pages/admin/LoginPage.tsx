import { LogIn } from "lucide-react";
import { FormEvent, useState } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

export function LoginPage() {
  const { login, token } = useAuth();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (token) {
    return <Navigate to="/admin" replace />;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setLoading(true);
    setError("");
    try {
      await login(String(form.get("email")), String(form.get("password")));
    } catch {
      setError("Email ou senha incorretos.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-paper px-4">
      <form className="panel w-full max-w-sm p-6" onSubmit={handleSubmit}>
        <h1 className="text-2xl font-bold">Entrar no painel</h1>
        <p className="mt-1 text-sm text-slate-600">Use admin@petshop.com / admin123 apos rodar o seed.</p>
        <label className="mt-5 block text-sm font-semibold">Email<input className="field mt-1" name="email" type="email" required /></label>
        <label className="mt-3 block text-sm font-semibold">Senha<input className="field mt-1" name="password" type="password" required /></label>
        {error ? <p className="mt-3 rounded-md bg-rose-100 px-3 py-2 text-sm font-semibold text-rose-800">{error}</p> : null}
        <button className="btn-primary mt-5 w-full" disabled={loading} type="submit">
          <LogIn size={16} />
          {loading ? "Entrando..." : "Entrar"}
        </button>
      </form>
    </main>
  );
}
