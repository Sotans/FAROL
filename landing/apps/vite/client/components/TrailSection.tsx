import { useState } from "react"
import { Check, Lock, Play, Sun, CircleDot, RotateCcw, ArrowRight, Zap } from "lucide-react"
import { Lighthouse } from "./Lighthouse"

export function TrailSection() {
  const [skipOpen, setSkipOpen] = useState(false)

  return (
    <section id="trilha" className="relative scroll-mt-16 overflow-hidden border-t border-border" data-oid="20862f0164" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="pointer-events-none absolute -left-40 top-20 h-[520px] w-[520px] rounded-full bg-accent/10 blur-3xl" data-oid="bf45ff8b56" />
      <div className="relative mx-auto max-w-7xl px-ds-md py-ds-2xl sm:px-ds-lg md:py-ds-3xl" data-oid="2f3a786dff">
        <div className="grid gap-ds-xl md:gap-ds-2xl lg:grid-cols-[1fr_1fr]" data-oid="76497aba2a">
          <div data-oid="63027ed1cc">
            <p className="font-label text-label text-ring" data-oid="35d58be0ec">A trilha</p>
            <h2 className="mt-ds-md font-display text-3xl font-extrabold leading-tight tracking-[-0.02em] text-foreground sm:text-4xl md:text-5xl" data-oid="959abfd4ea">O farol aponta o nó de hoje.</h2>
            <p className="mt-ds-md max-w-lg text-lg leading-relaxed text-muted-foreground" data-oid="45756870fc">Cada módulo é uma linha vertical de partes, uma nuance por vez. Feito fica verde, hoje brilha em âmbar, o resto espera com cadeado — ou você prova que já sabe.</p>

            <div className="mt-ds-xl rounded-xl border border-border bg-background p-ds-md shadow-[0_30px_80px_rgba(0,0,0,0.4)] sm:p-ds-lg" data-oid="7c9924cc97" data-oid-text-editable="false" data-oid-text-source="element:div|element:div|element:div|expression:93c108782fc3">
              <div className="flex items-center justify-between" data-oid="c5be81606d">
                <p className="flex items-center gap-ds-xs font-label text-label font-bold text-primary" data-oid="1a92df7d17"><Sun className="h-4 w-4" strokeWidth={2.4} data-oid="75f527a37f" />1 dia</p>
                <p className="flex items-center gap-ds-xs font-label text-label text-primary" data-oid="8a723e4bf5"><CircleDot className="h-4 w-4" strokeWidth={2.4} data-oid="bb2213bc29" />Meta de hoje cumprida</p>
              </div>
              <div className="mt-ds-md rounded-lg bg-accent p-ds-md" data-oid="1dc789b2de">
                <p className="font-caption text-caption font-bold text-foreground" data-oid="da5e61ae5a">Português · Módulo 1 · Tribunais</p>
                <p className="font-display text-2xl font-extrabold text-foreground" data-oid="9e18ab568d">Vírgula</p>
                <p className="font-caption text-caption text-foreground" data-oid="254d1e2b89">6 partes até o farol · conteúdo em revisão</p>
              </div>

              <div className="relative mt-ds-lg" data-oid="62a5d8a396">
                <div className="pointer-events-none absolute right-0 top-0 w-20 opacity-90 sm:w-28" data-oid="57581f4ffc">
                  <Lighthouse />
                </div>
                <ol className="relative ml-ds-xs border-l-2 border-input pl-ds-xl" data-oid="1d517c6768">
                  <li className="relative pb-ds-lg" data-oid="c7286fdf9f">
                    <button type="button" onClick={() => setSkipOpen(true)} aria-label="Parte 4 bloqueada: pular pra cá?" className="absolute -left-[58px] flex h-12 w-12 items-center justify-center rounded-full border-2 border-input bg-card text-muted-foreground hover:border-ring" data-oid="2d833e76cc">
                      <Lock className="h-5 w-5" strokeWidth={2.4} data-oid="04380d7c9c" />
                    </button>
                    <h3 className="font-label text-label font-bold text-foreground" data-oid="bdfd1d3741">Parte 4</h3>
                    <p className="font-caption text-caption text-muted-foreground" data-oid="6772ab6be8">Enumeração e o “e”</p>
                    <button type="button" onClick={() => setSkipOpen(true)} className="inline-flex min-h-12 items-center font-label text-label font-bold text-ring underline" data-oid="1edaf4d210">Pular pra cá?</button>
                  </li>
                  <li className="relative pb-ds-lg" data-oid="a9383c95f8">
                    <button type="button" onClick={() => setSkipOpen(true)} aria-label="Parte 3 bloqueada" className="absolute -left-[58px] flex h-12 w-12 items-center justify-center rounded-full border-2 border-input bg-card text-muted-foreground hover:border-ring" data-oid="bca9d94e49">
                      <Lock className="h-5 w-5" strokeWidth={2.4} data-oid="73cc2ddba7" />
                    </button>
                    <h3 className="font-label text-label font-bold text-foreground" data-oid="8c500b520f">Parte 3</h3>
                    <p className="font-caption text-caption text-muted-foreground" data-oid="93fa21d2bc">Adjunto adverbial deslocado</p>
                  </li>
                  <li className="relative pb-ds-lg" data-oid="6de54ff25b">
                    <span className="absolute -left-[62px] flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0_0_0_8px_rgba(255,200,87,0.18),0_0_32px_rgba(255,200,87,0.55)]" data-oid="52fd9fdea7">
                      <Play className="h-5 w-5 fill-current" strokeWidth={2.4} data-oid="e01853c25c" />
                    </span>
                    <h3 className="pt-ds-xs font-label text-label font-bold text-primary" data-oid="0dc0fea1e9">Parte 2, hoje</h3>
                    <p className="font-caption text-caption text-foreground" data-oid="3ccecd8ff7">Aposto e vocativo</p>
                  </li>
                  <li className="relative" data-oid="78b329e590">
                    <span className="absolute -left-[58px] flex h-12 w-12 items-center justify-center rounded-full bg-success text-success-foreground" data-oid="91ec988277">
                      <Check className="h-5 w-5" strokeWidth={3} data-oid="da5111f9ea" />
                    </span>
                    <h3 className="font-label text-label font-bold text-foreground" data-oid="cd41d69fcb">Parte 1</h3>
                    <p className="font-caption text-caption text-muted-foreground" data-oid="a2ba08b036">A vírgula proibida</p>
                  </li>
                </ol>
              </div>

              {skipOpen ? (
                <div className="mt-ds-lg animate-in fade-in slide-in-from-bottom-2 rounded-lg border border-input bg-card p-ds-md" data-oid="dc9483589b">
                  <h3 className="font-heading text-xl font-bold text-foreground" data-oid="24862b195e">Pular pra cá?</h3>
                  <p className="mt-ds-xs text-sm text-muted-foreground" data-oid="246da815ac">Já sabe isso? Prove e avance. Até 15 questões e 5 luzes — cada erro apaga uma. Vencer marca as Partes 2 a 3 como dominadas. Perder não pune.</p>
                  <div className="mt-ds-sm flex gap-ds-xs" aria-label="5 luzes" data-oid="5f5b934056">
                    <span className="h-3 w-3 rounded-full bg-primary" data-oid="f1d926689f" />
                    <span className="h-3 w-3 rounded-full bg-primary" data-oid="62afd90ec4" />
                    <span className="h-3 w-3 rounded-full bg-primary" data-oid="bbf2441a89" />
                    <span className="h-3 w-3 rounded-full bg-primary" data-oid="b8e23bd78d" />
                    <span className="h-3 w-3 rounded-full bg-primary" data-oid="aa050715cb" />
                  </div>
                  <button type="button" className="ds-button ds-button-primary mt-ds-md min-h-12 w-full shadow-[0_0_24px_rgba(255,200,87,0.35)]" data-oid="1041a07c55">Começar desafio <span className="font-body font-normal" data-oid="b1bb99eedc">+50 XP</span></button>
                  <button type="button" onClick={() => setSkipOpen(false)} className="mt-ds-xs min-h-12 w-full font-label text-label font-bold text-muted-foreground hover:text-foreground" data-oid="b14a9e0c8a">Prefiro fazer as lições</button>
                </div>
              ) : (
                <button type="button" className="ds-button ds-button-primary mt-ds-lg min-h-14 w-full text-base shadow-[0_0_28px_rgba(255,200,87,0.4)]" data-oid="a03d2c36dc">Continuar a Parte 2 <span className="font-body font-normal" data-oid="17d6e8bd77">+25 XP</span></button>
              )}
            </div>
            <p className="mt-ds-sm font-caption text-caption text-muted-foreground" data-oid="b31d0402bc">Toque num cadeado para ver o desafio.</p>
          </div>

          <div className="lg:pt-ds-3xl" data-oid="e065c0b13f">
            <p className="font-label text-label text-ring" data-oid="79ab296726">A revisão</p>
            <h2 className="mt-ds-md font-display text-3xl font-extrabold leading-tight tracking-[-0.02em] text-foreground sm:text-4xl md:text-5xl" data-oid="2e077cc191">Cada questão volta quando você está quase esquecendo.</h2>
            <p className="mt-ds-md max-w-lg text-lg leading-relaxed text-muted-foreground" data-oid="d4bb883412">Toda questão respondida vira um cartão de revisão espaçada (FSRS). Quando vence, aparece na aba Revisar e no card “Para você” da Trilha.</p>

            <ol className="mt-ds-xl flex flex-col gap-ds-md" data-oid="29f1858063">
              <li className="flex items-start gap-ds-md" data-oid="b686d756e4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-secondary font-display text-xl font-extrabold text-ring" data-oid="532f77d1cf">1</span>
                <div data-oid="fb5589b9aa">
                  <h3 className="font-heading text-xl font-bold text-foreground" data-oid="7b1ccb5aac">Você responde</h3>
                  <p className="text-base text-muted-foreground" data-oid="59e3291da8">A questão entra na sua memória como um cartão.</p>
                </div>
              </li>
              <li className="flex items-start gap-ds-md" data-oid="c163ad502a">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-secondary font-display text-xl font-extrabold text-ring" data-oid="e22fb66b5d">2</span>
                <div data-oid="1b17608b64">
                  <h3 className="font-heading text-xl font-bold text-foreground" data-oid="dbc1d01daa">O tempo passa</h3>
                  <p className="text-base text-muted-foreground" data-oid="dc7425fb4a">O algoritmo calcula quando a lembrança começa a falhar.</p>
                </div>
              </li>
              <li className="flex items-start gap-ds-md" data-oid="e51514d60d">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-secondary font-display text-xl font-extrabold text-ring" data-oid="0a51748174">3</span>
                <div data-oid="f89de02866">
                  <h3 className="font-heading text-xl font-bold text-foreground" data-oid="ebe83fc7a8">Ela volta na hora certa</h3>
                  <p className="text-base text-muted-foreground" data-oid="d020508988">Revisão rápida de até 10 questões. Sem repetir o que você já domina.</p>
                </div>
              </li>
            </ol>

            <div className="mt-ds-xl rounded-xl border border-border bg-card p-ds-lg" data-oid="ea61ebaf1e">
              <div className="flex items-center gap-ds-md" data-oid="8b984f0c03">
                <RotateCcw className="h-8 w-8 text-ring" strokeWidth={2.4} data-oid="8bd5c200b2" />
                <p className="font-display text-6xl font-extrabold text-ring" data-oid="bda9773424">5</p>
                <p className="font-heading text-lg font-bold text-foreground" data-oid="ea47e192d1">questões no ponto de revisar</p>
              </div>
              <button type="button" className="ds-button ds-button-primary mt-ds-lg min-h-14 w-full text-base shadow-[0_0_28px_rgba(255,200,87,0.35)]" data-oid="ba9de54baf">Revisar 5 questões <span className="font-body font-normal" data-oid="bbb3530985">+15 XP</span></button>
              <dl className="mt-ds-lg divide-y divide-border border-t border-border" data-oid="623d63b2eb">
                <div className="flex justify-between py-ds-sm" data-oid="fc64a4c9ed">
                  <dt className="text-base text-foreground" data-oid="2a4c7e1e9c">Vencem nos próximos 7 dias</dt>
                  <dd className="font-bold text-foreground" data-oid="2cd426e1f5">0</dd>
                </div>
                <div className="flex justify-between py-ds-sm" data-oid="1d85769463">
                  <dt className="text-base text-foreground" data-oid="ffe0bf0596">Questões na sua memória</dt>
                  <dd className="font-bold text-foreground" data-oid="31e91bc130">5</dd>
                </div>
              </dl>
            </div>

            <ul className="mt-ds-xl grid grid-cols-2 gap-ds-md sm:grid-cols-4" data-oid="eb53df10fc">
              <li className="rounded-lg border border-border p-ds-md" data-oid="8dd2ebfb2c">
                <Zap className="h-5 w-5 text-ring" strokeWidth={2.4} data-oid="a7fa940be7" />
                <p className="mt-ds-xs font-display text-2xl font-extrabold text-foreground" data-oid="32f61da43e">+25</p>
                <p className="font-caption text-caption text-muted-foreground" data-oid="a9f6f8730b">XP por lição</p>
              </li>
              <li className="rounded-lg border border-border p-ds-md" data-oid="f3799d0d93">
                <Zap className="h-5 w-5 text-ring" strokeWidth={2.4} data-oid="a2deca5b62" />
                <p className="mt-ds-xs font-display text-2xl font-extrabold text-foreground" data-oid="ef857b9ad3">+50</p>
                <p className="font-caption text-caption text-muted-foreground" data-oid="1ee139c278">farol aceso ou desafio</p>
              </li>
              <li className="rounded-lg border border-border p-ds-md" data-oid="d31c163836">
                <Zap className="h-5 w-5 text-ring" strokeWidth={2.4} data-oid="31d9ab7379" />
                <p className="mt-ds-xs font-display text-2xl font-extrabold text-foreground" data-oid="e5a8474d2a">+15</p>
                <p className="font-caption text-caption text-muted-foreground" data-oid="863d968b96">revisão rápida</p>
              </li>
              <li className="rounded-lg border border-border p-ds-md" data-oid="fcd9dfd6f2">
                <ArrowRight className="h-5 w-5 text-ring" strokeWidth={2.4} data-oid="4c3667d999" />
                <p className="mt-ds-xs font-display text-2xl font-extrabold text-foreground" data-oid="5ce66e5d82">1</p>
                <p className="font-caption text-caption text-muted-foreground" data-oid="f3c8e4bfe5">desafio por dia</p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
