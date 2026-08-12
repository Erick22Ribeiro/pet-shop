import { Plus, Trash2 } from "lucide-react";
import { FormEvent, useEffect, useState } from "react";
import { api } from "../../api/client";
import { PageHeader } from "../../components/PageHeader";
import type { Cliente, Pet } from "../../types";

export function PetsPage() {
  const [pets, setPets] = useState<Pet[]>([]);
  const [clientes, setClientes] = useState<Cliente[]>([]);

  function load() {
    api.get<Pet[]>("/api/pets/").then((response) => setPets(response.data));
    api.get<Cliente[]>("/api/clientes/").then((response) => setClientes(response.data));
  }

  useEffect(load, []);

  async function create(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    await api.post("/api/pets/", {
      nome: form.get("nome"),
      especie: form.get("especie"),
      raca: form.get("raca") || null,
      idade: form.get("idade") ? Number(form.get("idade")) : null,
      observacoes: form.get("observacoes") || null,
      cliente_id: Number(form.get("cliente_id"))
    });
    event.currentTarget.reset();
    load();
  }

  async function remove(id: number) {
    await api.delete(`/api/pets/${id}`);
    load();
  }

  return (
    <>
      <PageHeader title="Pets" subtitle="Pets vinculados aos clientes cadastrados." />
      <form className="panel mb-5 grid gap-3 p-4 lg:grid-cols-[1fr_1fr_1fr_90px_1fr_120px]" onSubmit={create}>
        <input className="field" name="nome" placeholder="Nome" required />
        <input className="field" name="especie" placeholder="Especie" required />
        <input className="field" name="raca" placeholder="Raca" />
        <input className="field" name="idade" min="0" placeholder="Idade" type="number" />
        <select className="field" name="cliente_id" required defaultValue="">
          <option value="" disabled>Cliente</option>
          {clientes.map((cliente) => <option key={cliente.id} value={cliente.id}>{cliente.nome}</option>)}
        </select>
        <button className="btn-primary" type="submit"><Plus size={16} />Adicionar</button>
        <textarea className="field lg:col-span-6" name="observacoes" placeholder="Observacoes" />
      </form>
      <div className="panel overflow-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-slate-100 text-xs uppercase text-slate-600"><tr><th className="p-3">Pet</th><th>Especie</th><th>Raca</th><th>Idade</th><th>Cliente</th><th></th></tr></thead>
          <tbody className="divide-y divide-slate-100">
            {pets.map((pet) => (
              <tr key={pet.id}><td className="p-3 font-semibold">{pet.nome}</td><td>{pet.especie}</td><td>{pet.raca}</td><td>{pet.idade}</td><td>{pet.cliente?.nome}</td><td><button className="btn-danger" onClick={() => remove(pet.id)} type="button"><Trash2 size={15} /></button></td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
