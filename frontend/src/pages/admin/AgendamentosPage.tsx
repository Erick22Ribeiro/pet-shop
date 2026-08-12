import { Plus, Trash2 } from "lucide-react";
import { FormEvent, useEffect, useState } from "react";
import { api } from "../../api/client";
import { PageHeader } from "../../components/PageHeader";
import { StatusBadge } from "../../components/StatusBadge";
import type { Agendamento, Cliente, Pet, Servico, StatusAgendamento } from "../../types";

const statusOptions: StatusAgendamento[] = ["pendente", "confirmado", "concluido", "cancelado"];

export function AgendamentosPage() {
  const [agendamentos, setAgendamentos] = useState<Agendamento[]>([]);
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [pets, setPets] = useState<Pet[]>([]);
  const [servicos, setServicos] = useState<Servico[]>([]);
  const [data, setData] = useState("");

  function load() {
    const suffix = data ? `?data=${data}` : "";
    api.get<Agendamento[]>(`/api/agendamentos/${suffix}`).then((response) => setAgendamentos(response.data));
    api.get<Cliente[]>("/api/clientes/").then((response) => setClientes(response.data));
    api.get<Pet[]>("/api/pets/").then((response) => setPets(response.data));
    api.get<Servico[]>("/api/servicos/").then((response) => setServicos(response.data));
  }

  useEffect(load, [data]);

  async function create(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    await api.post("/api/agendamentos/", {
      cliente_id: Number(form.get("cliente_id")),
      pet_id: form.get("pet_id") ? Number(form.get("pet_id")) : null,
      servico_id: Number(form.get("servico_id")),
      data_hora: form.get("data_hora"),
      observacoes: form.get("observacoes") || null
    });
    event.currentTarget.reset();
    load();
  }

  async function updateStatus(id: number, status: StatusAgendamento) {
    await api.put(`/api/agendamentos/${id}`, { status });
    load();
  }

  async function remove(id: number) {
    await api.delete(`/api/agendamentos/${id}`);
    load();
  }

  return (
    <>
      <PageHeader title="Agendamentos" subtitle="Confirme solicitacoes publicas, crie horarios e acompanhe a agenda do dia." />
      <form className="panel mb-5 grid gap-3 p-4 lg:grid-cols-[1fr_1fr_1fr_190px_1fr_120px]" onSubmit={create}>
        <select className="field" name="cliente_id" required defaultValue="">
          <option value="" disabled>Cliente</option>
          {clientes.map((cliente) => <option key={cliente.id} value={cliente.id}>{cliente.nome}</option>)}
        </select>
        <select className="field" name="pet_id" defaultValue="">
          <option value="">Pet opcional</option>
          {pets.map((pet) => <option key={pet.id} value={pet.id}>{pet.nome}</option>)}
        </select>
        <select className="field" name="servico_id" required defaultValue="">
          <option value="" disabled>Servico</option>
          {servicos.map((servico) => <option key={servico.id} value={servico.id}>{servico.nome}</option>)}
        </select>
        <input className="field" name="data_hora" type="datetime-local" required />
        <input className="field" name="observacoes" placeholder="Observacoes" />
        <button className="btn-primary" type="submit"><Plus size={16} />Criar</button>
      </form>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <label className="text-sm font-semibold">Filtrar por dia<input className="field mt-1 w-52" value={data} onChange={(event) => setData(event.target.value)} type="date" /></label>
        {data ? <button className="btn-secondary mt-6" onClick={() => setData("")} type="button">Limpar</button> : null}
      </div>
      <div className="grid gap-4">
        {agendamentos.map((item) => (
          <article className="panel grid gap-4 p-4 lg:grid-cols-[1.2fr_1fr_auto]" key={item.id}>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-bold">{item.cliente?.nome}</h3>
                <StatusBadge status={item.status} />
                {item.origem_publica ? <span className="rounded-md bg-amber-100 px-2 py-1 text-xs font-bold text-amber-800">site</span> : null}
              </div>
              <p className="mt-1 text-sm text-slate-600">{item.pet?.nome ?? "Pet nao informado"} - {item.servico?.nome}</p>
              <p className="text-sm font-semibold">{new Date(item.data_hora).toLocaleString("pt-BR")}</p>
              {item.observacoes ? <p className="mt-2 text-sm text-slate-600">{item.observacoes}</p> : null}
            </div>
            <select className="field h-10" value={item.status} onChange={(event) => updateStatus(item.id, event.target.value as StatusAgendamento)}>
              {statusOptions.map((status) => <option key={status} value={status}>{status}</option>)}
            </select>
            <button className="btn-danger h-10" onClick={() => remove(item.id)} type="button"><Trash2 size={15} /></button>
          </article>
        ))}
      </div>
    </>
  );
}
