import { Plus, Trash2 } from "lucide-react";
import { FormEvent, useEffect, useState } from "react";
import { api } from "../../api/client";
import { PageHeader } from "../../components/PageHeader";
import type { Cliente } from "../../types";

export function ClientesPage() {
  const [clientes, setClientes] = useState<Cliente[]>([]);

  function load() {
    api.get<Cliente[]>("/api/clientes/").then((response) => setClientes(response.data));
  }

  useEffect(load, []);

  async function create(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    await api.post("/api/clientes/", Object.fromEntries(form.entries()));
    event.currentTarget.reset();
    load();
  }

  async function remove(id: number) {
    await api.delete(`/api/clientes/${id}`);
    load();
  }

  return (
    <>
      <PageHeader title="Clientes" subtitle="Cadastro base para pets e agendamentos." />
      <form className="panel mb-5 grid gap-3 p-4 md:grid-cols-5" onSubmit={create}>
        <input className="field" name="nome" placeholder="Nome" required />
        <input className="field" name="telefone" placeholder="Telefone" required />
        <input className="field" name="email" placeholder="Email" type="email" />
        <input className="field" name="endereco" placeholder="Endereco" />
        <button className="btn-primary" type="submit"><Plus size={16} />Adicionar</button>
      </form>
      <div className="panel overflow-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-slate-100 text-xs uppercase text-slate-600"><tr><th className="p-3">Nome</th><th>Telefone</th><th>Email</th><th>Endereco</th><th></th></tr></thead>
          <tbody className="divide-y divide-slate-100">
            {clientes.map((cliente) => (
              <tr key={cliente.id}><td className="p-3 font-semibold">{cliente.nome}</td><td>{cliente.telefone}</td><td>{cliente.email}</td><td>{cliente.endereco}</td><td><button className="btn-danger" onClick={() => remove(cliente.id)} type="button"><Trash2 size={15} /></button></td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
