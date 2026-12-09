import { assetPath } from "../lib/assetPath"

export function ClosingCTA() {
  return (
    <section className="relative overflow-hidden border-t border-border" data-oid="146bc869b7" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="absolute inset-0 bg-card" data-oid="95205469c6">
        <img
          src={assetPath("mercury-stock/adobe-stock-345075533-e771380f9e6d.jpg")}
          alt=""
          className="h-full w-full object-cover opacity-70"
          onError={(event) => {
            event.currentTarget.hidden = true
          }} data-oid="7287893087"
        />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/85 to-background/40 md:bg-gradient-to-r md:to-background/20" data-oid="93286f6d87" />
      <div className="relative mx-auto max-w-7xl px-ds-md py-ds-2xl sm:px-ds-lg sm:py-ds-3xl md:py-[8rem]" data-oid="b38c335b4d">
        <div className="max-w-2xl" data-oid="3b9658f3c3">
          <p className="font-label text-label text-ring" data-oid="6355fb0d98">Hoje é o dia 1</p>
          <h2 className="mt-ds-md font-display text-[2.5rem] font-extrabold leading-[1.02] tracking-[-0.02em] text-foreground sm:text-5xl md:text-7xl" data-oid="05515f9efa">Acenda o primeiro farol.</h2>
          <p className="mt-ds-lg text-base leading-relaxed sm:text-lg text-muted-foreground" data-oid="4ba2e44c47">Uma lição de boas-vindas, cinco questões fáceis e +25 XP. Sem cadastro para começar e sem culpa se amanhã for corrido.</p>
          <div className="mt-ds-xl flex flex-col gap-ds-sm sm:flex-row sm:flex-wrap sm:items-center sm:gap-ds-md" data-oid="ac8e931690">
            <a href="#licao" className="ds-button ds-button-primary min-h-14 w-full px-ds-xl text-base sm:w-auto shadow-[0_0_32px_rgba(255,200,87,0.45)]" data-oid="5b7f134c9a">Começar agora</a>
            <a href="#topo" className="ds-button ds-button-secondary min-h-14 w-full px-ds-xl text-base sm:w-auto" data-oid="74e420de57">Já tenho conta</a>
          </div>
        </div>
      </div>
      <footer className="relative border-t border-border bg-background/90" data-oid="3688f5a7fc">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-ds-sm px-ds-md py-ds-lg sm:px-ds-lg md:flex-row md:items-center" data-oid="9bb58621da">
          <p className="font-display text-lg font-extrabold tracking-[0.3em] text-foreground" data-oid="6e8b3643b4">FAROL</p>
          <p className="font-caption text-caption text-muted-foreground" data-oid="5ee78359ee">App de estudo diário para concursos públicos · Android e iOS</p>
        </div>
      </footer>
    </section>
  )
}
