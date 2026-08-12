import { ArrowRight, CalendarDays, HeartHandshake, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

export function HomePage() {
  return (
    <>
      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-[1.05fr_0.95fr] md:items-center">
          <div className="py-4">
            <p className="text-sm font-bold uppercase tracking-wide text-coral">Banho, tosa e cuidado diario</p>
            <h1 className="mt-3 max-w-2xl text-4xl font-black leading-tight text-ink md:text-6xl">
              Petshop Aurora
            </h1>
            <p className="mt-4 max-w-xl text-lg text-slate-600">
              Serviços de higiene e bem-estar com agenda organizada, equipe atenciosa e atendimento pensado para deixar cada visita mais tranquila.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/agendar" className="btn-primary">
                <CalendarDays size={18} />
                Solicitar agendamento
              </Link>
              <Link to="/servicos" className="btn-secondary">
                Ver servicos
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
          <img
            className="h-[360px] w-full rounded-lg object-cover shadow-soft md:h-[470px]"
            src="https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=1200&q=80"
            alt="Cachorro recebendo cuidado em petshop"
          />
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-4 px-4 py-10 md:grid-cols-3">
        {[
          { icon: ShieldCheck, title: "Equipe preparada", text: "Rotina de atendimento clara, cuidadosa e registrada no sistema." },
          { icon: HeartHandshake, title: "Servicos sob medida", text: "Banho, tosa, unhas e hidratação com preços visíveis." },
          { icon: CalendarDays, title: "Agenda simples", text: "O cliente solicita pelo site e o painel confirma o melhor horario." }
        ].map(({ icon: Icon, title, text }) => (
          <article key={title} className="panel p-5">
            <Icon className="text-leaf" size={28} />
            <h2 className="mt-4 text-lg font-bold">{title}</h2>
            <p className="mt-2 text-sm text-slate-600">{text}</p>
          </article>
        ))}
      </section>
    </>
  );
}
