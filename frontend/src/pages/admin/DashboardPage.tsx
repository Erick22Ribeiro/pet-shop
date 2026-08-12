import { CalendarCheck, Clock, PawPrint, Scissors, Users } from "lucide-react";
import { useEffect, useState } from "react";
import { api } from "../../api/client";
import { PageHeader } from "../../components/PageHeader";
import { StatusBadge } from "../../components/StatusBadge";
import type { Agendamento, DashboardStats } from "../../types";

export function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [pendentes, setPendentes] = useState<Agendamento[]>([]);

  useEffect(() => {
    api.get<DashboardStats>("/api/dashboard/stats").then((response) => setStats(response.data));
    api.get<Agendamento[]>("/api/agendamentos/?status=pendente").then((response) => setPendentes(response.data.slice(0, 5)));
  }, []);

  const cards = [
    { label: "Clientes", value: stats?.total_clientes ?? 0, icon: Users },
    { label: "Pets", value: stats?.total_pets ?? 0, icon: PawPrint },
    { label: "Hoje", value: stats?.agendamentos_hoje ?? 0, icon: CalendarCheck },
    { label: "Pendentes", value: stats?.solicitacoes_pendentes ?? 0, icon: Clock },
    { label: "Servicos", value: stats?.total_servicos ?? 0, icon: Scissors }
  ];

  return (
    <>
      <PageHeader title="Dashboard" subtitle="Resumo operacional do petshop." />
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {cards.map(({ label, value, icon: Icon }) => (
          <article className="panel p-4" key={label}>
            <Icon className="text-leaf" size={24} />
            <p className="mt-3 text-3xl font-black">{value}</p>
            <p className="text-sm font-semibold text-slate-600">{label}</p>
          </article>
        ))}
      </section>
      <section className="panel mt-6 overflow-hidden">
        <div className="border-b border-slate-200 p-4">
          <h2 className="font-bold">Solicitacoes pendentes</h2>
        </div>
        <div className="divide-y divide-slate-100">
          {pendentes.length === 0 ? <p className="p-4 text-sm text-slate-600">Nenhuma solicitacao pendente.</p> : null}
          {pendentes.map((item) => (
            <div className="grid gap-2 p-4 md:grid-cols-[1fr_auto_auto]" key={item.id}>
              <div>
                <strong>{item.cliente?.nome}</strong>
                <p className="text-sm text-slate-600">{item.servico?.nome} - {new Date(item.data_hora).toLocaleString("pt-BR")}</p>
              </div>
              <StatusBadge status={item.status} />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
