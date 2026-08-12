import { Clock, DollarSign } from "lucide-react";
import { useEffect, useState } from "react";
import { api } from "../../api/client";
import { PageHeader } from "../../components/PageHeader";
import type { Servico } from "../../types";

export function ServicesPage() {
  const [servicos, setServicos] = useState<Servico[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get<Servico[]>("/api/public/servicos").then((response) => setServicos(response.data)).finally(() => setLoading(false));
  }, []);

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <PageHeader title="Servicos" subtitle="Escolha o cuidado ideal e solicite um horario pelo site." />
      {loading ? <p className="text-sm text-slate-600">Carregando servicos...</p> : null}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {servicos.map((servico) => (
          <article key={servico.id} className="panel flex flex-col p-5">
            <h2 className="text-lg font-bold">{servico.nome}</h2>
            <p className="mt-2 min-h-12 text-sm text-slate-600">{servico.descricao}</p>
            <div className="mt-5 flex flex-wrap gap-2 text-sm">
              <span className="inline-flex items-center gap-1 rounded-md bg-skysoft px-2 py-1 font-semibold">
                <Clock size={15} />
                {servico.duracao_minutos} min
              </span>
              <span className="inline-flex items-center gap-1 rounded-md bg-emerald-100 px-2 py-1 font-semibold text-emerald-800">
                <DollarSign size={15} />
                R$ {servico.preco.toFixed(2)}
              </span>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
