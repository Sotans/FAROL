export function SiteNav() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur" data-oid="77dddddef0" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-ds-sm px-ds-md py-ds-xs sm:gap-ds-md sm:px-ds-lg sm:py-ds-sm" data-oid="36b8b02730">
        <a href="#topo" className="flex min-h-12 items-center gap-ds-sm" data-oid="2e916f5e11">
          <span className="inline-block h-3 w-3 rounded-full bg-primary shadow-[0_0_16px_4px_rgba(255,200,87,0.45)]" aria-hidden="true" data-oid="3f69312386" />
          <span className="font-display text-lg font-extrabold tracking-[0.3em] sm:text-xl text-foreground" data-oid="c6d922646b">FAROL</span>
        </a>
        <nav className="hidden items-center gap-ds-lg md:flex" aria-label="Seções" data-oid="39c5026405">
          <a href="#principios" className="font-label text-label text-muted-foreground hover:text-foreground" data-oid="f6ef15daf6">Princípios</a>
          <a href="#licao" className="font-label text-label text-muted-foreground hover:text-foreground" data-oid="d8daaa269a">A lição</a>
          <a href="#trilha" className="font-label text-label text-muted-foreground hover:text-foreground" data-oid="8e32cd1093">Trilha e revisão</a>
          <a href="#telas" className="font-label text-label text-muted-foreground hover:text-foreground" data-oid="631dbe3207">Telas</a>
          <a href="#conteudo" className="font-label text-label text-muted-foreground hover:text-foreground" data-oid="a1c12516b8">Conteúdo</a>
        </nav>
        <a href="#licao" className="ds-button ds-button-primary min-h-12 px-ds-md sm:px-ds-lg shadow-[0_0_24px_rgba(255,200,87,0.35)]" data-oid="5b72d8982f">Testar uma lição</a>
      </div>
    </header>
  )
}
