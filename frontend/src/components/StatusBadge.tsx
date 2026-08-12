import type { StatusAgendamento } from "../types";

const classes: Record<StatusAgendamento, string> = {
  pendente: "bg-amber-100 text-amber-800",
  confirmado: "bg-emerald-100 text-emerald-800",
  concluido: "bg-sky-100 text-sky-800",
  cancelado: "bg-rose-100 text-rose-800"
};

export function StatusBadge({ status }: { status: StatusAgendamento }) {
  return <span className={`rounded-md px-2 py-1 text-xs font-bold ${classes[status]}`}>{status}</span>;
}
