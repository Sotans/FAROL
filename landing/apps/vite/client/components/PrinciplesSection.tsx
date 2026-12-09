import { CalendarCheck, HeartHandshake, Route, Brain, Target } from "lucide-react"

export function PrinciplesSection() {
  return (
    <section id="principios" className="relative scroll-mt-16 border-t border-border" data-oid="95df66d748" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="mx-auto max-w-7xl px-ds-md py-ds-2xl sm:px-ds-lg md:py-ds-3xl" data-oid="989958c921">
        <div className="grid gap-ds-xl md:gap-ds-2xl lg:grid-cols-[0.9fr_1.1fr]" data-oid="cbbc464a7a">
          <div className="lg:sticky lg:top-28 lg:self-start" data-oid="70e1f8b8f8">
            <p className="font-label text-label text-ring" data-oid="54abb67456">Princípios do hábito</p>
            <h2 className="mt-ds-md font-display text-3xl font-extrabold leading-tight tracking-[-0.02em] text-foreground sm:text-4xl md:text-5xl" data-oid="33a16cb8f7">
              Na dúvida entre mais conteúdo e mais constância, a constância vence.
            </h2>
            <p className="mt-ds-lg max-w-lg text-lg leading-relaxed text-muted-foreground" data-oid="d8e337a0c4">
              Feito para quem estuda à noite, cansado, com pouco tempo. Cada sessão termina com algo concluído — e um dia ruim nunca vira mensagem de culpa.
            </p>
            <div className="mt-ds-xl rounded-xl border-2 border-ring/50 bg-secondary/40 p-ds-lg" data-oid="a4a58bca16">
              <p className="font-display text-6xl font-extrabold text-ring" data-oid="fec457c1de">1</p>
              <p className="mt-ds-xs font-display text-xl font-bold text-foreground" data-oid="3c52442f42">lição por dia é o padrão</p>
              <p className="mt-ds-xs text-base text-muted-foreground" data-oid="dc6289c971">5 a 7 minutos. O app nunca empurra uma meta maior.</p>
            </div>
          </div>

          <ol className="grid gap-ds-md sm:grid-cols-2" data-oid="64b8210d5d">
            <li className="rounded-xl border border-border bg-card p-ds-lg sm:col-span-2" data-oid="3a1d346f9b">
              <CalendarCheck className="h-7 w-7 text-ring" strokeWidth={2.4} data-oid="0d98b7dbfa" />
              <h3 className="mt-ds-md font-heading text-heading font-bold text-foreground" data-oid="6a69dd110c">Constância e pequenas conclusões</h3>
              <p className="mt-ds-sm text-base leading-relaxed text-muted-foreground" data-oid="22fa3f3940">Toda sessão fecha um ciclo: uma parte da trilha, uma revisão, um dia marcado. Pequeno todo dia vence grande de vez em quando.</p>
            </li>
            <li className="rounded-xl border border-border bg-card p-ds-lg sm:translate-y-ds-lg" data-oid="f0872efe23">
              <Target className="h-7 w-7 text-ring" strokeWidth={2.4} data-oid="8161e4de27" />
              <h3 className="mt-ds-md font-heading text-xl font-bold text-foreground" data-oid="b1afa806d5">Meta diária mínima</h3>
              <p className="mt-ds-sm text-base leading-relaxed text-muted-foreground" data-oid="959eefafc5">1, 2 ou 3 lições por dia — com 1 já marcada como recomendada. Dá para mudar quando quiser.</p>
            </li>
            <li className="rounded-xl border border-border bg-card p-ds-lg" data-oid="b7b979add1">
              <HeartHandshake className="h-7 w-7 text-ring" strokeWidth={2.4} data-oid="ec50dacfd4" />
              <h3 className="mt-ds-md font-heading text-xl font-bold text-foreground" data-oid="c2e78d5f86">Dia ruim não pune</h3>
              <p className="mt-ds-sm text-base leading-relaxed text-muted-foreground" data-oid="e3e2384644">Errou? “Quase.” em coral suave, nunca vermelho agressivo. Perdeu um dia? Nenhum sermão, só o próximo passo.</p>
            </li>
            <li className="rounded-xl border border-border bg-card p-ds-lg sm:translate-y-ds-lg" data-oid="bda85b95e0">
              <Route className="h-7 w-7 text-ring" strokeWidth={2.4} data-oid="d9db588faf" />
              <h3 className="mt-ds-md font-heading text-xl font-bold text-foreground" data-oid="fafba82833">Trilha flexível</h3>
              <p className="mt-ds-sm text-base leading-relaxed text-muted-foreground" data-oid="12e6d32cf5">Nós à frente ficam bloqueados, mas o desafio “Pular pra cá?” deixa provar o que já sabe e avançar.</p>
            </li>
            <li className="rounded-xl border border-border bg-card p-ds-lg" data-oid="2542a4f578">
              <Brain className="h-7 w-7 text-ring" strokeWidth={2.4} data-oid="87457e8ac0" />
              <h3 className="mt-ds-md font-heading text-xl font-bold text-foreground" data-oid="9157f6361a">Carga cognitiva baixa</h3>
              <p className="mt-ds-sm text-base leading-relaxed text-muted-foreground" data-oid="df8eca9559">Um conceito por lição, uma ação principal por tela, texto nunca menor que 12 px e alvos de toque de 48 px.</p>
            </li>
          </ol>
        </div>
      </div>
    </section>
  )
}
