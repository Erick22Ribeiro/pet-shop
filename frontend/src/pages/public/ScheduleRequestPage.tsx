import { Send } from "lucide-react";
import { FormEvent, useEffect, useState } from "react";
import { api } from "../../api/client";
import { PageHeader } from "../../components/PageHeader";
import type { Servico } from "../../types";

export function ScheduleRequestPage() {
  const [servicos, setServicos] = useState<Servico[]>([]);
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);

  useEffect(() => {
    api.get<Servico[]>("/api/public/servicos").then((response) => setServicos(response.data));
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    setMessage("");
    const form = new FormData(event.currentTarget);
    const payload = Object.fromEntries(form.entries());

    try {
      await api.post("/api/public/agendamentos", payload);
      event.currentTarget.reset();
      setMessage("Solicitacao enviada. A equipe vai confirmar o horario pelo telefone informado.");
    } catch {
      setMessage("Nao foi possivel enviar a solicitacao. Confira os dados e tente novamente.");
    } finally {
      setSending(false);
    }
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <PageHeader title="Solicitar agendamento" subtitle="Preencha os dados principais para a equipe confirmar o atendimento." />
      <form className="panel grid gap-4 p-6" onSubmit={handleSubmit}>
        <div className="grid gap-4 md:grid-cols-2">
          <label className="text-sm font-semibold">Nome do cliente<input className="field mt-1" name="nome_cliente" required /></label>
          <label className="text-sm font-semibold">Telefone<input className="field mt-1" name="telefone" required /></label>
          <label className="text-sm font-semibold">Email<input className="field mt-1" name="email" type="email" /></label>
          <label className="text-sm font-semibold">Nome do pet<input className="field mt-1" name="nome_pet" /></label>
          <label className="text-sm font-semibold">Especie<input className="field mt-1" name="especie_pet" placeholder="Cachorro, gato..." /></label>
          <label className="text-sm font-semibold">Data e horario<input className="field mt-1" name="data_hora" type="datetime-local" required /></label>
        </div>
        <label className="text-sm font-semibold">
          Servico
          <select className="field mt-1" name="servico_id" required defaultValue="">
            <option value="" disabled>Selecione</option>
            {servicos.map((servico) => <option key={servico.id} value={servico.id}>{servico.nome}</option>)}
          </select>
        </label>
        <label className="text-sm font-semibold">Observacoes<textarea className="field mt-1 min-h-24" name="observacoes" /></label>
        {message ? <p className="rounded-md bg-skysoft px-3 py-2 text-sm font-semibold">{message}</p> : null}
        <button className="btn-primary w-fit" disabled={sending} type="submit">
          <Send size={16} />
          {sending ? "Enviando..." : "Enviar solicitacao"}
        </button>
      </form>
    </main>
  );
}
