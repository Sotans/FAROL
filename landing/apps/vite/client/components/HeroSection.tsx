import { Flame, Sparkles, Clock } from "lucide-react"
import { Lighthouse } from "./Lighthouse"

export function HeroSection() {
  return (
    <section id="topo" className="relative overflow-hidden" data-oid="7ff9250d3b" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,rgba(43,95,217,0.28),transparent_60%)]" data-oid="b999a4c69a" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" data-oid="e95c071585" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-ds-xl px-ds-md pb-ds-2xl pt-ds-xl sm:px-ds-lg md:gap-ds-2xl md:pb-ds-3xl md:pt-ds-2xl lg:grid-cols-[1.05fr_1fr] lg:pt-ds-3xl" data-oid="2b7c2683be">
        <div data-oid="ec4c0b9349">
          <p className="inline-flex items-center gap-ds-xs rounded-full border border-input px-ds-md py-ds-xs font-label text-label text-ring" data-oid="8aa2225148">
            <Sparkles className="h-4 w-4" strokeWidth={2.4} data-oid="c696b99700" />
            App de estudo diário para concursos públicos
          </p>
          <h1 className="mt-ds-lg font-display text-[2.5rem] font-extrabold leading-[1.02] tracking-[-0.02em] text-foreground sm:text-5xl md:text-7xl" data-oid="f8ba7e80fe">
            Estude alguns minutos por dia.
          </h1>
          <p className="mt-ds-sm font-display text-3xl font-extrabold leading-[1.05] tracking-[-0.02em] text-muted-foreground sm:text-4xl md:text-6xl" data-oid="a6e6b00f0e">
            O hábito vem depois.
          </p>
          <p className="mt-ds-lg max-w-xl font-body text-base leading-relaxed sm:text-lg text-muted-foreground" data-oid="6bf720a484">
            Não falta material para o concurseiro. Falta constância. O FAROL entrega lições curtas, de um conceito por vez, com revisão que volta na hora certa — sem obrigar ninguém a repetir o que já sabe.
          </p>
          <div className="mt-ds-xl flex flex-col gap-ds-sm sm:flex-row sm:flex-wrap sm:items-center sm:gap-ds-md" data-oid="34a4d94d4a">
            <a href="#licao" className="ds-button ds-button-primary min-h-14 w-full px-ds-xl text-base sm:w-auto shadow-[0_0_32px_rgba(255,200,87,0.4)]" data-oid="5ded44e8c4">Começar uma lição</a>
            <a href="#telas" className="ds-button ds-button-secondary min-h-14 w-full px-ds-xl text-base sm:w-auto" data-oid="fb51f01c0a">Ver as telas</a>
          </div>
          <ul className="mt-ds-xl grid max-w-xl grid-cols-3 gap-ds-sm sm:mt-ds-2xl sm:gap-ds-md" data-oid="804b5750c9">
            <li className="rounded-lg border border-border bg-card p-ds-sm sm:p-ds-md" data-oid="1071d3dd0d">
              <Clock className="h-5 w-5 text-ring" strokeWidth={2.4} data-oid="927e3e4cd1" />
              <p className="mt-ds-sm font-display text-xl font-extrabold sm:text-2xl text-foreground" data-oid="fb07f74aa9">5–7 min</p>
              <p className="font-caption text-caption text-muted-foreground" data-oid="fd8b958033">por lição</p>
            </li>
            <li className="rounded-lg border border-border bg-card p-ds-sm sm:p-ds-md" data-oid="320fa541c5">
              <Flame className="h-5 w-5 text-ring" strokeWidth={2.4} data-oid="cbf1f0fe3c" />
              <p className="mt-ds-sm font-display text-xl font-extrabold sm:text-2xl text-foreground" data-oid="530b09ec5e">1 lição</p>
              <p className="font-caption text-caption text-muted-foreground" data-oid="1d38dc4d61">meta diária padrão</p>
            </li>
            <li className="rounded-lg border border-border bg-card p-ds-sm sm:p-ds-md" data-oid="f3274fbc27">
              <Sparkles className="h-5 w-5 text-ring" strokeWidth={2.4} data-oid="99baefdc6d" />
              <p className="mt-ds-sm font-display text-xl font-extrabold sm:text-2xl text-foreground" data-oid="39fa3a2045">18 tipos</p>
              <p className="font-caption text-caption text-muted-foreground" data-oid="719df9907f">de questão</p>
            </li>
          </ul>
        </div>
        <div className="relative mx-auto w-full max-w-[260px] sm:max-w-sm lg:max-w-xl" data-oid="e4f520cd76">
          <div className="pointer-events-none absolute left-1/2 top-[28%] h-40 w-40 -translate-x-1/2 sm:h-64 sm:w-64 rounded-full bg-primary/10 blur-3xl" data-oid="cfaada464c" />
          <Lighthouse className="relative w-full" />
          <p className="relative -mt-ds-md text-center font-display text-3xl font-extrabold tracking-[0.35em] text-foreground sm:text-4xl md:text-5xl" data-oid="262228517c">FAROL</p>
        </div>
      </div>
    </section>
  )
}
