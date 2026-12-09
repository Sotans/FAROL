import { useState } from "react"
import { X, Check, Lamp, RotateCcw, MousePointerClick, CircleCheck, FileText } from "lucide-react"
import { questions, otherTypes } from "./lessonData"

type Status = "idle" | "right" | "wrong" | "reveal"

export function LessonDemo() {
  const [qIndex, setQIndex] = useState(0)
  const [answer, setAnswer] = useState<string | null>(null)
  const [placed, setPlaced] = useState<string[]>([])
  const [ruler, setRuler] = useState(20)
  const [status, setStatus] = useState<Status>("idle")
  const [misses, setMisses] = useState(0)
  const [hints, setHints] = useState(3)
  const [hintOpen, setHintOpen] = useState(false)
  const [done, setDone] = useState<string[]>([])

  const q = questions[qIndex]
  const locked = status !== "idle"
  const current = q.kind === "order" ? (placed.length === q.options.length ? placed.join(" ") : null) : q.kind === "ruler" ? String(ruler) : answer
  const ready = current !== null && status === "idle"
  const progress = Math.round(((done.length + (status === "right" ? 0 : 0)) / questions.length) * 100)

  function pick(index: number) {
    setQIndex(index)
    setAnswer(null)
    setPlaced([])
    setRuler(20)
    setStatus("idle")
    setMisses(0)
    setHintOpen(false)
  }

  function confirm() {
    if (!ready) return
    if (current === q.correct) {
      setStatus("right")
      if (!done.includes(q.id)) setDone([...done, q.id])
    } else if (misses === 0) {
      setStatus("wrong")
      setMisses(1)
    } else {
      setStatus("reveal")
    }
  }

  function retry() {
    setAnswer(null)
    setPlaced([])
    setStatus("idle")
  }

  function next() {
    pick((qIndex + 1) % questions.length)
  }

  function useHint() {
    if (hintOpen || hints === 0) return
    setHints(hints - 1)
    setHintOpen(true)
  }

  function optionState(option: string) {
    if (status === "right" && option === q.correct) return "right"
    if (status === "reveal" && option === q.correct) return "right"
    if ((status === "wrong" || status === "reveal") && option === answer) return "wrong"
    return "idle"
  }

  const optionClass =
    "min-h-14 w-full rounded-lg border-2 border-input bg-card px-ds-md py-ds-sm text-center font-label text-base font-bold text-foreground transition-colors hover:border-ring aria-pressed:border-ring aria-pressed:bg-secondary data-[state=right]:border-success data-[state=right]:bg-success/15 data-[state=right]:text-success data-[state=wrong]:border-destructive data-[state=wrong]:bg-destructive/15 data-[state=wrong]:text-destructive"

  return (
    <section id="licao" className="relative scroll-mt-16 border-t border-border bg-[linear-gradient(180deg,transparent,rgba(26,42,66,0.55))]" data-oid="2698080b32" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="mx-auto max-w-7xl px-ds-md py-ds-2xl sm:px-ds-lg md:py-ds-3xl" data-oid="b40e23a629">
        <div className="max-w-3xl" data-oid="1b774373c2">
          <p className="font-label text-label text-ring" data-oid="b9db6647fb">Dentro de uma questão</p>
          <h2 className="mt-ds-md font-display text-3xl font-extrabold leading-tight tracking-[-0.02em] text-foreground sm:text-4xl md:text-5xl" data-oid="db737b5347">Toque, confirme, entenda. Uma ação por tela.</h2>
          <p className="mt-ds-md text-base leading-relaxed text-muted-foreground sm:text-lg" data-oid="c2b851ec53">Experimente aqui. Tocar só seleciona (em azul). Confirmar fica apagado até haver resposta. Errou a primeira? Tente de novo. Errou a segunda? A resposta aparece.</p>
        </div>

        <div className="mt-ds-xl grid gap-ds-lg md:mt-ds-2xl md:gap-ds-xl lg:grid-cols-[280px_minmax(0,460px)_1fr] lg:items-start" data-oid="b290c92456">
          <div className="min-w-0" data-oid="53e76fb1a6">
            <p className="font-label text-label text-muted-foreground" data-oid="de23e04632">Escolha um tipo</p>
            <div role="listbox" aria-label="Tipos de questão" className="-mx-ds-md mt-ds-sm flex snap-x gap-ds-sm overflow-x-auto px-ds-md pb-ds-xs sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 lg:flex-col" data-oid="4aa72c4123">
              {questions.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={qIndex === index}
                  onClick={() => pick(index)}
                  className="flex min-h-12 shrink-0 snap-start items-center justify-between gap-ds-sm whitespace-nowrap rounded-md border-2 border-input bg-card px-ds-md text-left font-label text-label font-bold text-foreground hover:border-ring aria-selected:border-ring aria-selected:bg-secondary" data-oid="bbf906642a" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-text-editable="false" data-oid-text-source="element:span|expression:9e995aa6edc8"
                >
                  <span data-oid="afc592721f" data-oid-shared="true" data-oid-instance-targetable="true">{item.label}</span>
                  {done.includes(item.id) && <CircleCheck className="h-4 w-4 text-success" strokeWidth={2.4} data-oid="448fd89f41" data-oid-shared="true" />}
                </button>
              ))}
            </div>
            <p className="mt-ds-lg font-label text-label text-muted-foreground" data-oid="3cf59772e4">E mais 12 tipos no app</p>
            <ul className="mt-ds-sm flex flex-wrap gap-ds-xs" data-oid="0381af17a3">
              {otherTypes.map((t, index) => (
                <li key={index} className="rounded-full border border-border px-ds-sm py-ds-xs font-caption text-caption text-muted-foreground" data-oid="ef1f06492a" data-oid-shared="true" data-oid-instance-targetable="true">{t}</li>
              ))}
            </ul>
          </div>

          <div className="relative mx-auto flex min-h-[600px] w-full max-w-[460px] flex-col overflow-hidden rounded-[24px] border border-border bg-background p-ds-md sm:min-h-[640px] sm:rounded-[28px] sm:p-ds-lg shadow-[0_30px_80px_rgba(0,0,0,0.45)]" data-oid="4ea622fe1b" data-oid-text-editable="false" data-oid-text-source="element:div|element:div|element:h3|expression:d4d31fa8eee7|element:div|element:button|expression:75edbe2e018a|expression:5dacedb759d3|expression:9282f2c3a396">
            <div className="flex items-center gap-ds-md" data-oid="76c68cfef4">
              <button type="button" aria-label="Fechar lição" onClick={() => pick(0)} className="flex h-12 w-12 items-center justify-center rounded-full text-muted-foreground hover:text-foreground" data-oid="f0e4070697">
                <X className="h-6 w-6" strokeWidth={2.4} data-oid="cc102abf17" />
              </button>
              <div className="h-3 flex-1 overflow-hidden rounded-full bg-muted" data-oid="e8991c6e36">
                <div className="h-full rounded-full bg-primary transition-all duration-500" style={{ width: `${Math.max(progress, 4)}%` }} data-oid="93c3e3d158" data-oid-style-dynamic="width" />
              </div>
            </div>

            <div className="mt-ds-md flex items-center justify-between" data-oid="d859c8db66">
              <span className="rounded-full bg-secondary px-ds-sm py-ds-xs font-caption text-caption font-bold text-ring" data-oid="ba2a56ccee">{q.label}</span>
              <button type="button" onClick={useHint} className="inline-flex min-h-12 items-center gap-ds-xs rounded-full border-2 border-input px-ds-md font-label text-label font-bold text-foreground hover:border-ring" data-oid="1e30975430" data-oid-text-editable="false">
                <Lamp className="h-4 w-4 text-primary" strokeWidth={2.4} data-oid="6a278ad7b7" />
                Dica · {hints}
              </button>
            </div>

            <h3 className="mt-ds-lg font-heading text-xl font-bold leading-snug text-foreground" data-oid="71848aad56">{q.prompt}</h3>

            {hintOpen && (
              <p className="mt-ds-md flex items-center gap-ds-sm rounded-md border border-primary/50 bg-primary/10 px-ds-md py-ds-sm font-label text-label text-primary" data-oid="ab147a5af5" data-oid-text-editable="false">
                <Lamp className="h-4 w-4 shrink-0" strokeWidth={2.4} data-oid="d2af8c6482" />
                {q.hint}
              </p>
            )}

            <div className="flex flex-1 flex-col justify-center py-ds-lg" data-oid="6f7303f0cd" data-oid-text-editable="false" data-oid-text-source="expression:1690dbfa9cc8|expression:af46bb43cbe1|expression:2879a098a963|expression:bb202237e1df|expression:b99e08883fd3">
              {q.kind === "choice" && (
                <div className="flex flex-col gap-ds-sm" data-oid="5a2f837f21">
                  {q.options.map((option, index) => (
                    <button key={index} type="button" disabled={locked} aria-pressed={answer === option && status === "idle"} data-state={optionState(option)} onClick={() => setAnswer(option)} className={optionClass} data-oid="cfaf53a440" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-classname-dynamic="true">
                      {option}
                    </button>
                  ))}
                </div>
              )}

              {q.kind === "law" && (
                <div className="flex flex-col gap-ds-sm" data-oid="ae7ca79c55" data-oid-text-editable="false" data-oid-text-source="element:div|expression:0a49db497e92">
                  <div className="rounded-lg bg-card p-ds-md" data-oid="b4d6b3b051">
                    <p className="font-caption text-caption font-bold text-ring" data-oid="1a1051a84e">CF, art. 5º, XI</p>
                    <p className="mt-ds-xs text-sm leading-relaxed text-foreground" data-oid="f5d0906787">A casa é asilo inviolável do indivíduo, ninguém nela podendo penetrar sem consentimento do morador, <span className="rounded-sm border-b-2 border-ring px-ds-xs font-bold text-ring" data-oid="a2781d7dd7">{answer ?? "_____"}</span> em caso de flagrante delito ou desastre, ou para prestar socorro, ou, durante o dia, por determinação judicial.</p>
                  </div>
                  {q.options.map((option, index) => (
                    <button key={index} type="button" disabled={locked} aria-pressed={answer === option && status === "idle"} data-state={optionState(option)} onClick={() => setAnswer(option)} className={optionClass} data-oid="138f283b48" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-classname-dynamic="true">
                      {option}
                    </button>
                  ))}
                </div>
              )}

              {q.kind === "order" && (
                <div data-oid="75b464c1c7" data-oid-text-editable="false" data-oid-text-source="element:div|element:div|expression:36d7635a3428">
                  <div className="flex min-h-14 flex-wrap gap-ds-sm border-b-2 border-input pb-ds-sm" data-oid="f4f4e0957b" data-oid-text-editable="false" data-oid-text-source="expression:171056b3cbee|expression:f660ba1eac74">
                    {placed.map((chip, index) => (
                      <button key={index} type="button" disabled={locked} onClick={() => setPlaced(placed.filter((p) => p !== chip))} className="min-h-12 rounded-md border-2 border-ring bg-secondary px-ds-md font-label text-label font-bold text-foreground" data-oid="90ac3f4227" data-oid-shared="true" data-oid-instance-targetable="true">
                        {chip}
                      </button>
                    ))}
                    {placed.length === 0 && <span className="self-center font-label text-label text-muted-foreground" data-oid="d2f918d22b">Toque nos blocos para montar a frase</span>}
                  </div>
                  <div className="mt-ds-lg flex flex-wrap justify-center gap-ds-sm" data-oid="87b2a087c5">
                    {q.options.filter((o) => !placed.includes(o)).map((chip, index) => (
                      <button key={index} type="button" disabled={locked} onClick={() => setPlaced([...placed, chip])} className="min-h-12 rounded-md border-2 border-input bg-card px-ds-md font-label text-label font-bold text-foreground hover:border-ring" data-oid="66b3a8b221" data-oid-shared="true" data-oid-instance-targetable="true">
                        {chip}
                      </button>
                    ))}
                  </div>
                  {status === "reveal" && <p className="mt-ds-lg rounded-md bg-success/15 px-ds-md py-ds-sm font-label text-label font-bold text-success" data-oid="651e2284eb" data-oid-text-editable="false" data-oid-text-source="text|expression:561d731f6f0f">Esta é a resposta: {q.correct}</p>}
                </div>
              )}

              {q.kind === "ruler" && (
                <div className="text-center" data-oid="89408f554e" data-oid-text-editable="false" data-oid-text-source="element:output|element:input|element:div|expression:668c9187c161">
                  <output className="font-display text-5xl font-extrabold text-foreground" data-oid="e0e36b2873" data-oid-text-editable="false" data-oid-text-source="text|expression:5f55d09a5132">R$ {ruler}</output>
                  <input type="range" min={0} max={100} step={5} value={ruler} disabled={locked} onChange={(e) => setRuler(Number(e.target.value))} aria-label="Preço final" className="mt-ds-lg h-12 w-full cursor-pointer accent-[#FFC857]" data-oid="7e7ab52f7f" />
                  <div className="flex justify-between font-caption text-caption text-muted-foreground" data-oid="1f9cc4c493">
                    <span data-oid="5f5af31cf8">0</span>
                    <span data-oid="cf46557177">25</span>
                    <span data-oid="aa2eb77754">50</span>
                    <span data-oid="8dfd76d90d">75</span>
                    <span data-oid="66daa5aaef">100</span>
                  </div>
                  {status === "reveal" && <p className="mt-ds-lg rounded-md bg-success/15 px-ds-md py-ds-sm font-label text-label font-bold text-success" data-oid="e259090ebf">Esta é a resposta: R$ 60</p>}
                </div>
              )}

              {q.kind === "venn" && (
                <div data-oid="fa8864e1d7">
                  <svg viewBox="0 0 300 170" className="mx-auto w-full max-w-xs" aria-hidden="true" data-oid="40bf9337ef" data-oid-text-editable="false" data-oid-text-source="element:text|element:text|element:circle|element:circle|expression:05e48fe7ae9d">
                    <text x="70" y="14" className="fill-foreground font-heading text-[13px] font-bold">Fiscal</text>
                    <text x="190" y="14" className="fill-foreground font-heading text-[13px] font-bold">Servidor</text>
                    <circle cx="110" cy="95" r="68" className={answer === "Só fiscal" ? "fill-accent/60 stroke-ring" : "fill-secondary/40 stroke-ring"} strokeWidth="2.5" />
                    <circle cx="190" cy="95" r="68" className={answer === "Só servidor" ? "fill-accent/60 stroke-primary" : "fill-transparent stroke-primary"} strokeWidth="2.5" />
                    {answer === "Fiscal e servidor" && <path d="M150 39 A68 68 0 0 1 150 151 A68 68 0 0 1 150 39 Z" className="fill-accent/70" />}
                  </svg>
                  <div className="mt-ds-md flex flex-wrap justify-center gap-ds-sm" data-oid="ac3861c8f9">
                    {q.options.map((option, index) => (
                      <button key={index} type="button" disabled={locked} aria-pressed={answer === option && status === "idle"} data-state={optionState(option)} onClick={() => setAnswer(option)} className="min-h-12 rounded-full border-2 border-input bg-card px-ds-md font-label text-label font-bold text-foreground hover:border-ring aria-pressed:border-ring aria-pressed:bg-secondary data-[state=right]:border-success data-[state=right]:bg-success/15 data-[state=right]:text-success data-[state=wrong]:border-destructive data-[state=wrong]:bg-destructive/15 data-[state=wrong]:text-destructive" data-oid="f2a6932940" data-oid-shared="true" data-oid-instance-targetable="true">
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button type="button" aria-disabled={!ready} onClick={confirm} className="ds-button ds-button-primary min-h-14 w-full text-base shadow-[0_0_28px_rgba(255,200,87,0.35)] aria-disabled:cursor-not-allowed aria-disabled:bg-muted aria-disabled:text-muted-foreground aria-disabled:shadow-none" data-oid="684c561b93">
              Confirmar
            </button>

            {status === "right" && (
              <div className="absolute inset-x-0 bottom-0 animate-in slide-in-from-bottom rounded-t-xl border-t-4 border-success bg-card p-ds-md sm:p-ds-lg duration-300" data-oid="64dc434006">
                <p className="flex items-center gap-ds-sm font-heading text-xl font-bold text-success" data-oid="39b7d31b55"><Check className="h-5 w-5" strokeWidth={2.4} data-oid="6d56b64392" />Correto!</p>
                <p className="mt-ds-sm text-sm leading-relaxed text-foreground" data-oid="8ae87ca5c6">{q.explain}</p>
                <p className="mt-ds-sm rounded-md bg-background px-ds-md py-ds-sm text-sm text-muted-foreground" data-oid="fa773a995a" data-oid-text-editable="false" data-oid-text-source="element:span|expression:8e4ed5f80458"><span className="font-bold text-ring" data-oid="20e6ed94b7">Armadilha de prova: </span>{q.trap}</p>
                <button type="button" onClick={next} className="ds-button ds-button-primary mt-ds-md min-h-14 w-full text-base shadow-[0_0_28px_rgba(255,200,87,0.35)]" data-oid="08d5cde4ad">Continuar</button>
              </div>
            )}
            {status === "wrong" && (
              <div className="absolute inset-x-0 bottom-0 animate-in slide-in-from-bottom rounded-t-xl border-t-4 border-destructive bg-card p-ds-md sm:p-ds-lg duration-300" data-oid="c817a044f1">
                <p className="flex items-center gap-ds-sm font-heading text-xl font-bold text-destructive" data-oid="a1ae918694"><X className="h-5 w-5" strokeWidth={2.4} data-oid="aebeb8d131" />Quase.</p>
                <p className="mt-ds-sm text-sm leading-relaxed text-foreground" data-oid="245e844001">Vamos olhar com calma. Tente de novo, e a dica continua disponível.</p>
                <button type="button" onClick={retry} className="ds-button ds-button-primary mt-ds-md min-h-14 w-full text-base shadow-[0_0_28px_rgba(255,200,87,0.35)]" data-oid="7b2dcefd8a"><RotateCcw className="h-4 w-4" strokeWidth={2.4} data-oid="96191ecd77" />Tentar de novo</button>
              </div>
            )}
            {status === "reveal" && (
              <div className="absolute inset-x-0 bottom-0 animate-in slide-in-from-bottom rounded-t-xl border-t-4 border-input bg-card p-ds-md sm:p-ds-lg duration-300" data-oid="b7a5e3c719">
                <p className="font-heading text-xl font-bold text-foreground" data-oid="4c63bb28fa">Esta é a resposta.</p>
                <p className="mt-ds-sm text-sm leading-relaxed text-foreground" data-oid="cdff9fde16">{q.explain}</p>
                <p className="mt-ds-sm text-sm text-muted-foreground" data-oid="463b7713bf">Ela volta no fim da lição para você fixar.</p>
                <button type="button" onClick={next} className="ds-button ds-button-primary mt-ds-md min-h-14 w-full text-base shadow-[0_0_28px_rgba(255,200,87,0.35)]" data-oid="112b1460b6">Continuar</button>
              </div>
            )}
          </div>

          <ol className="flex flex-col gap-ds-md" data-oid="eb7fc908da">
            <li className="flex gap-ds-md rounded-lg border border-border bg-card p-ds-md" data-oid="3bbb188fe8">
              <FileText className="mt-ds-xs h-6 w-6 shrink-0 text-ring" strokeWidth={2.4} data-oid="7883f90082" />
              <div data-oid="ee6cbf39b4">
                <h3 className="font-heading text-lg font-bold text-foreground" data-oid="378217ea86">1. Ler o enunciado</h3>
                <p className="mt-ds-xs text-sm leading-relaxed text-muted-foreground" data-oid="4822591673">Enunciado grande, um conceito só. Chip mostra o tipo da questão.</p>
              </div>
            </li>
            <li className="flex gap-ds-md rounded-lg border border-border bg-card p-ds-md" data-oid="8252eaa937">
              <MousePointerClick className="mt-ds-xs h-6 w-6 shrink-0 text-ring" strokeWidth={2.4} data-oid="3d4da65d9f" />
              <div data-oid="3e8dc40b6d">
                <h3 className="font-heading text-lg font-bold text-foreground" data-oid="9149819c02">2. Tocar só seleciona</h3>
                <p className="mt-ds-xs text-sm leading-relaxed text-muted-foreground" data-oid="31cf5993af">A opção fica azul maré. Nada é enviado por engano.</p>
              </div>
            </li>
            <li className="flex gap-ds-md rounded-lg border border-border bg-card p-ds-md" data-oid="224408b654">
              <Check className="mt-ds-xs h-6 w-6 shrink-0 text-success" strokeWidth={2.4} data-oid="ddaaf8a69f" />
              <div data-oid="696e770153">
                <h3 className="font-heading text-lg font-bold text-foreground" data-oid="e10ab9db8f">3. Folha de resultado</h3>
                <p className="mt-ds-xs text-sm leading-relaxed text-muted-foreground" data-oid="f95a1f50b6">Sobe do rodapé: verde com explicação e “Armadilha de prova”, ou coral com nova chance.</p>
              </div>
            </li>
            <li className="flex gap-ds-md rounded-lg border border-border bg-card p-ds-md" data-oid="9b42e145c5">
              <Lamp className="mt-ds-xs h-6 w-6 shrink-0 text-primary" strokeWidth={2.4} data-oid="0451118af5" />
              <div data-oid="2095ba5608">
                <h3 className="font-heading text-lg font-bold text-foreground" data-oid="437eda6964">3 dicas por dia</h3>
                <p className="mt-ds-xs text-sm leading-relaxed text-muted-foreground" data-oid="c03b5f7c33">A lanterna acende quando você usa uma. Sem penalidade.</p>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </section>
  )
}
