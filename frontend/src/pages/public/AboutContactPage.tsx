import { AtSign, Mail, MapPin, Phone } from "lucide-react";
import { PageHeader } from "../../components/PageHeader";

export function AboutContactPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <PageHeader title="Sobre e contato" subtitle="Um petshop de bairro com processos simples e atendimento próximo." />
      <div className="grid gap-6 md:grid-cols-[1fr_0.9fr]">
        <section className="panel p-6">
          <h2 className="text-xl font-bold">Cuidado com agenda, carinho e previsibilidade</h2>
          <p className="mt-3 text-slate-600">
            O Petshop Aurora organiza as solicitações do site em um painel interno. Assim a equipe confirma horarios,
            acompanha clientes e pets, e mantem os serviços atualizados para quem visita a vitrine online.
          </p>
          <div className="mt-6 grid gap-3 text-sm text-slate-700">
            <span className="flex items-center gap-2"><MapPin size={18} className="text-leaf" /> Rua das Palmeiras, 120 - Centro</span>
            <span className="flex items-center gap-2"><Phone size={18} className="text-leaf" /> (11) 95555-0101</span>
            <span className="flex items-center gap-2"><Mail size={18} className="text-leaf" /> contato@petshopaurora.com</span>
            <span className="flex items-center gap-2"><AtSign size={18} className="text-leaf" /> @petshopaurora</span>
          </div>
        </section>
        <div className="panel overflow-hidden">
          <div className="grid h-full min-h-[320px] place-items-center bg-skysoft p-6 text-center">
            <div>
              <MapPin className="mx-auto text-leaf" size={44} />
              <p className="mt-4 text-lg font-bold">Mapa opcional</p>
              <p className="mt-2 text-sm text-slate-600">Espaco reservado para incorporar Google Maps ou OpenStreetMap.</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
