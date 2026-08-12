import { Plus, Trash2 } from "lucide-react";
import { FormEvent, useEffect, useState } from "react";
import { api } from "../../api/client";
import { PageHeader } from "../../components/PageHeader";
import type { Servico } from "../../types";

export function ServicosPage() {
  const [servicos, setServicos] = useState<Servico[]>([]);

  function load() {
    api.get<Servico[]>("/api/servicos/").then((response) => setServicos(response.data));
  }

  useEffect(load, []);

  async function create(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    await api.post("/api/servicos/", {
      nome: form.get("nome"),
      descricao: form.get("descricao"),
      duracao_minutos: Number(form.get("duracao_minutos")),
      preco: Number(form.get("preco")),
      ativo: Number(form.get("ativo"))
    });
    event.currentTarget.reset();
    load();
  }

  async function remove(id: number) {
    await api.delete(`/api/servicos/${id}`);
    load();
  }

  async function toggle(servico: Servico) {
    await api.put(`/api/servicos/${servico.id}`, { ativo: servico.ativo ? 0 : 1 });
    load();
  }

  return (
    <>
      <PageHeader title="Servicos" subtitle="Itens exibidos na vitrine publica e usados nos agendamentos." />
      <form className="panel mb-5 grid gap-3 p-4 lg:grid-cols-[1fr_1.5fr_120px_120px_120px_120px]" onSubmit={create}>
        <input className="field" name="nome" placeholder="Nome" required />
        <input className="field" name="descricao" placeholder="Descricao" />
        <input className="field" name="duracao_minutos" min="1" placeholder="Min" type="number" required />
        <input className="field" name="preco" min="0" placeholder="Preco" step="0.01" type="number" required />
        <select className="field" name="ativo" defaultValue="1"><option value="1">Ativo</option><option value="0">Inativo</option></select>
        <button className="btn-primary" type="submit"><Plus size={16} />Adicionar</button>
      </form>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {servicos.map((servico) => (
          <article className="panel p-4" key={servico.id}>
            <div className="flex items-start justify-between gap-3">
              <div><h3 className="font-bold">{servico.nome}</h3><p className="mt-1 text-sm text-slate-600">{servico.descricao}</p></div>
              <button className="btn-danger" onClick={() => remove(servico.id)} type="button"><Trash2 size={15} /></button>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
              <span className="rounded-md bg-skysoft px-2 py-1 font-semibold">{servico.duracao_minutos} min</span>
              <span className="rounded-md bg-emerald-100 px-2 py-1 font-semibold text-emerald-800">R$ {servico.preco.toFixed(2)}</span>
              <button className="btn-secondary" onClick={() => toggle(servico)} type="button">{servico.ativo ? "Ativo" : "Inativo"}</button>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
