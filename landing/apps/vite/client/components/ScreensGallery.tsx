import { Scale, Briefcase, ShieldCheck, Sparkles, Sun, CircleDot, Info, Lock, Star } from "lucide-react"
import { Lighthouse } from "./Lighthouse"

function GuideFace({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true" data-oid="26b72d4bda" data-oid-instance-targetable="true" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-classname-dynamic="true">
      <circle cx="50" cy="50" r="48" className="fill-secondary" />
      <circle cx="50" cy="56" r="28" fill="#D9976B" />
      <path d="M22 50 Q22 20 50 20 Q78 20 78 50 Q70 34 50 34 Q34 34 22 50 Z" fill="#3B2A22" />
      <circle cx="40" cy="56" r="3.5" className="fill-background" />
      <circle cx="60" cy="56" r="3.5" className="fill-background" />
      <path d="M40 67 Q50 75 60 67" fill="none" className="stroke-background" strokeWidth="3" strokeLinecap="round" />
      <path d="M30 86 Q50 74 70 86 L70 98 L30 98 Z" className="fill-accent" />
    </svg>
  )
}

const frame = "flex h-[480px] w-[260px] shrink-0 snap-start flex-col overflow-hidden rounded-[28px] border border-border bg-background p-ds-md shadow-[0_24px_60px_rgba(0,0,0,0.4)]"

export function ScreensGallery() {
  return (
    <section id="telas" className="relative scroll-mt-16 border-t border-border bg-card/40" data-oid="5616644829" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="mx-auto max-w-7xl px-ds-md py-ds-2xl sm:px-ds-lg md:py-ds-3xl" data-oid="3fa4a7311d">
        <div className="flex flex-col justify-between gap-ds-md md:flex-row md:items-end" data-oid="f5b9ca1e9f">
          <div className="max-w-2xl" data-oid="75e4d817b2">
            <p className="font-label text-label text-ring" data-oid="756f224b77">As telas</p>
            <h2 className="mt-ds-md font-display text-3xl font-extrabold leading-tight tracking-[-0.02em] text-foreground sm:text-4xl md:text-5xl" data-oid="dc92b223a5">Do primeiro toque ao primeiro farol aceso.</h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-muted-foreground" data-oid="18bada412d">Sem cadastro para começar: carreira, guia, meta, lição de boas-vindas, conclusão e diagnóstico de 2 minutos. Depois, as quatro abas do dia a dia.</p>
        </div>

        <div className="-mx-ds-md mt-ds-xl flex snap-x snap-mandatory scroll-px-ds-md gap-ds-md overflow-x-auto px-ds-md pb-ds-lg sm:-mx-ds-lg sm:scroll-px-ds-lg sm:gap-ds-lg sm:px-ds-lg md:mt-ds-2xl xl:mx-0 xl:grid xl:grid-cols-4 xl:overflow-visible xl:px-0" data-oid="a93132d7af">
          <figure className="flex flex-col gap-ds-sm" data-oid="25a3ad1970">
            <div className={frame} data-oid="f59a106c75" data-oid-classname-dynamic="true">
              <div className="flex flex-1 flex-col items-center justify-center" data-oid="6f3d7a7421">
                <Lighthouse className="w-48" />
                <p className="font-display text-3xl font-extrabold tracking-[0.3em] text-foreground" data-oid="d2365ae3aa">FAROL</p>
                <p className="mt-ds-sm text-center text-sm text-muted-foreground" data-oid="5f772a5706">Estude alguns minutos por dia. O hábito vem depois.</p>
              </div>
              <span className="flex min-h-12 items-center justify-center rounded-lg bg-primary font-label text-label font-bold text-primary-foreground shadow-[0_0_20px_rgba(255,200,87,0.35)]" data-oid="4aa3b3fc1f">Começar</span>
              <span className="mt-ds-sm text-center font-caption text-caption font-bold text-muted-foreground" data-oid="cce16f0916">Já tenho conta</span>
            </div>
            <figcaption className="font-label text-label font-bold text-foreground" data-oid="b1d21703a4">1. Boas-vindas</figcaption>
          </figure>

          <figure className="flex flex-col gap-ds-sm" data-oid="5e4c309bb2">
            <div className={frame} data-oid="8fe852ad28" data-oid-classname-dynamic="true">
              <p className="font-heading text-lg font-bold text-foreground" data-oid="ceee64ceea">O que você quer ser?</p>
              <p className="font-caption text-caption text-muted-foreground" data-oid="dcb1edf26e">Escolha sua carreira e montamos sua trilha.</p>
              <div className="mt-ds-md flex flex-col gap-ds-sm" data-oid="ce8fc0d5ba">
                <div className="flex items-center gap-ds-sm rounded-md border-2 border-input bg-card p-ds-sm" data-oid="61098f82c5">
                  <Briefcase className="h-6 w-6 text-ring" strokeWidth={2.4} data-oid="725a1e979e" />
                  <div data-oid="b730eb4bad">
                    <p className="font-label text-label font-bold text-foreground" data-oid="857d2dfd62">Administrativo</p>
                    <p className="font-caption text-caption text-muted-foreground" data-oid="9f5d6a4649">INSS, prefeituras, órgãos</p>
                  </div>
                </div>
                <div className="flex items-center gap-ds-sm rounded-md border-2 border-ring bg-secondary p-ds-sm" data-oid="7f15ddee54">
                  <Scale className="h-6 w-6 text-foreground" strokeWidth={2.4} data-oid="28a526b455" />
                  <div data-oid="f87b663ce7">
                    <p className="font-label text-label font-bold text-foreground" data-oid="d72c0bb66f">Tribunais</p>
                    <p className="font-caption text-caption text-ring" data-oid="784855b9d9">Técnico e analista judiciário</p>
                  </div>
                </div>
                <div className="flex items-center gap-ds-sm rounded-md border-2 border-input bg-card p-ds-sm" data-oid="74217893b7">
                  <ShieldCheck className="h-6 w-6 text-ring" strokeWidth={2.4} data-oid="0f87e4529d" />
                  <div data-oid="8153a3d7f7">
                    <p className="font-label text-label font-bold text-foreground" data-oid="017737e664">Policial</p>
                    <p className="font-caption text-caption text-muted-foreground" data-oid="ada306ed1a">PM, Civil, Penal, Federal</p>
                  </div>
                </div>
              </div>
              <p className="mt-ds-md font-caption text-caption font-bold text-foreground" data-oid="3af68b350b">Em breve</p>
              <div className="mt-ds-xs flex flex-wrap gap-ds-xs" data-oid="85f7dfd288">
                <span className="rounded-full border-2 border-input px-ds-sm py-ds-xs font-caption text-caption text-foreground" data-oid="c16d41f084">Bancário</span>
                <span className="rounded-full border-2 border-input px-ds-sm py-ds-xs font-caption text-caption text-foreground" data-oid="7a27dc70e5">Fiscal</span>
                <span className="rounded-full border-2 border-input px-ds-sm py-ds-xs font-caption text-caption text-foreground" data-oid="e8f129b38a">Professor</span>
                <span className="rounded-full border-2 border-input px-ds-sm py-ds-xs font-caption text-caption text-foreground" data-oid="d39b16de09">Saúde</span>
              </div>
              <span className="mt-auto flex min-h-12 items-center justify-center rounded-lg bg-primary font-label text-label font-bold text-primary-foreground" data-oid="4ecc0a9fcf">Continuar</span>
            </div>
            <figcaption className="font-label text-label font-bold text-foreground" data-oid="39f81a2909">2. Carreira</figcaption>
          </figure>

          <figure className="flex flex-col gap-ds-sm" data-oid="8fcde79cdd">
            <div className={frame} data-oid="937e8fece3" data-oid-classname-dynamic="true">
              <p className="mx-auto mt-ds-md max-w-[200px] rounded-lg border border-border bg-card p-ds-sm text-center font-caption text-caption text-foreground" data-oid="2da0c1a25d">Oi! Eu vou te acompanhar na sua trilha de Tribunais. Vamos começar pequeno?</p>
              <GuideFace className="mx-auto mt-ds-md w-28" />
              <p className="mt-ds-md text-center font-caption text-caption text-muted-foreground" data-oid="80e2f4ec66">Como você quer ver seu guia?</p>
              <div className="mt-ds-sm flex justify-center gap-ds-sm" data-oid="fd1a8d693a">
                <span className="h-8 w-8 rounded-full bg-[#F3D3B0]" data-oid="18ebd87dd5" />
                <span className="h-8 w-8 rounded-full bg-[#D9976B] ring-2 ring-ring ring-offset-2 ring-offset-background" data-oid="0850ffdca9" />
                <span className="h-8 w-8 rounded-full bg-[#A86B45]" data-oid="7ba8885d5b" />
                <span className="h-8 w-8 rounded-full bg-[#6B4430]" data-oid="0f63735e90" />
              </div>
              <div className="mt-ds-sm flex justify-center gap-ds-sm" data-oid="bbaf60d063">
                <span className="h-8 w-8 rounded-full bg-[#2A2F3A] ring-2 ring-ring ring-offset-2 ring-offset-background" data-oid="b1f698e9c7" />
                <span className="h-8 w-8 rounded-full bg-[#5A3A28]" data-oid="9939ac39ef" />
                <span className="h-8 w-8 rounded-full bg-[#B07D45]" data-oid="b7a49f0cff" />
                <span className="h-8 w-8 rounded-full bg-[#CFCAC2]" data-oid="d39a21464d" />
              </div>
              <span className="mt-auto flex min-h-12 items-center justify-center rounded-lg bg-primary font-label text-label font-bold text-primary-foreground" data-oid="898eaa5b8a">Vamos lá</span>
            </div>
            <figcaption className="font-label text-label font-bold text-foreground" data-oid="2e667581aa">3. Guia</figcaption>
          </figure>

          <figure className="flex flex-col gap-ds-sm" data-oid="916f26c91e">
            <div className={frame} data-oid="1833265995" data-oid-classname-dynamic="true">
              <p className="font-heading text-lg font-bold text-foreground" data-oid="16fd8eddf9">Sua meta diária</p>
              <p className="font-caption text-caption text-muted-foreground" data-oid="764ac3eeb2">Comece pequeno. Pequeno todo dia vence grande de vez em quando.</p>
              <div className="mt-ds-md flex flex-col gap-ds-sm" data-oid="ff72327edb">
                <div className="rounded-md border-2 border-ring bg-secondary p-ds-sm" data-oid="ca2feabe5e">
                  <p className="font-label text-label font-bold text-foreground" data-oid="fce3b7d84b">1 lição por dia</p>
                  <p className="font-caption text-caption text-ring" data-oid="3f5d2daef1">5 a 7 minutos · recomendado</p>
                </div>
                <div className="rounded-md border-2 border-input bg-card p-ds-sm" data-oid="03f5917c02">
                  <p className="font-label text-label font-bold text-foreground" data-oid="f8dc4495e0">2 lições por dia</p>
                  <p className="font-caption text-caption text-muted-foreground" data-oid="3bddbe06ca">10 a 14 minutos</p>
                </div>
                <div className="rounded-md border-2 border-input bg-card p-ds-sm" data-oid="29ef492306">
                  <p className="font-label text-label font-bold text-foreground" data-oid="b86ba0d55c">3 lições por dia</p>
                  <p className="font-caption text-caption text-muted-foreground" data-oid="25d75e2170">15 a 20 minutos</p>
                </div>
              </div>
              <p className="mt-ds-md text-center font-caption text-caption text-muted-foreground" data-oid="6fd27f97e4">Você pode mudar quando quiser.</p>
              <span className="mt-auto flex min-h-12 items-center justify-center rounded-lg bg-primary font-label text-label font-bold text-primary-foreground" data-oid="4ac776e7e0">Confirmar</span>
            </div>
            <figcaption className="font-label text-label font-bold text-foreground" data-oid="386528bcaa">4. Meta diária</figcaption>
          </figure>

          <figure className="flex flex-col gap-ds-sm" data-oid="cdf5ff3fc9">
            <div className={frame} data-oid="e0254dea3b" data-oid-classname-dynamic="true">
              <Lighthouse className="mx-auto w-40" />
              <p className="text-center font-heading text-lg font-bold text-foreground" data-oid="abf5b3c27d">Primeira lição concluída!</p>
              <p className="text-center font-caption text-caption text-muted-foreground" data-oid="f7f62b19d8">Dia 1 concluído. Você começou, e é isso que importa.</p>
              <p className="mt-ds-sm flex items-center justify-center gap-ds-xs font-display text-3xl font-extrabold text-success" data-oid="380e08ce1e"><Sparkles className="h-6 w-6 text-primary" strokeWidth={2.4} data-oid="ec146372ad" />+25 XP</p>
              <div className="mt-ds-md grid grid-cols-3 gap-ds-xs" data-oid="4ec5054b36">
                <div className="rounded-md bg-card p-ds-xs text-center" data-oid="a6c3d66526">
                  <p className="font-display text-base font-extrabold text-foreground" data-oid="fb90966ba3">1/5</p>
                  <p className="font-caption text-caption text-muted-foreground" data-oid="db369ddae8">de primeira</p>
                </div>
                <div className="rounded-md bg-card p-ds-xs text-center" data-oid="43e88a2f9b">
                  <p className="font-display text-base font-extrabold text-primary" data-oid="b48d14ceb8">1 dia</p>
                  <p className="font-caption text-caption text-muted-foreground" data-oid="d4606f98dc">seguidos</p>
                </div>
                <div className="rounded-md bg-card p-ds-xs text-center" data-oid="4c168f13ec">
                  <p className="font-display text-base font-extrabold text-primary" data-oid="f547f92e29">Meta</p>
                  <p className="font-caption text-caption text-muted-foreground" data-oid="4533f5cc83">cumprida</p>
                </div>
              </div>
              <span className="mt-auto flex min-h-12 items-center justify-center rounded-lg bg-primary font-label text-label font-bold text-primary-foreground" data-oid="900a7cba93">Descobrir meu ponto de partida</span>
            </div>
            <figcaption className="font-label text-label font-bold text-foreground" data-oid="e7c33a47c8">5. Conclusão</figcaption>
          </figure>

          <figure className="flex flex-col gap-ds-sm" data-oid="579c551520">
            <div className={frame} data-oid="12856ae55c" data-oid-classname-dynamic="true">
              <p className="font-display text-2xl font-extrabold text-primary" data-oid="94ba4cfca4">Seu ponto de partida</p>
              <p className="font-caption text-caption text-muted-foreground" data-oid="5f9346f9f2">Sua trilha foi ajustada a partir daqui.</p>
              <div className="mt-ds-md rounded-md border border-border bg-card p-ds-sm" data-oid="948539bc4c">
                <div className="flex justify-between" data-oid="fe55b62852">
                  <p className="font-label text-label font-bold text-foreground" data-oid="346f722ab7">Português</p>
                  <p className="font-caption text-caption font-bold text-primary" data-oid="caa46b5afe">Iniciante</p>
                </div>
                <div className="mt-ds-xs h-2 rounded-full bg-muted" data-oid="9c5394d830"><div className="h-full w-1/6 rounded-full bg-primary" data-oid="2c62da5b0b" /></div>
                <p className="mt-ds-xs font-caption text-caption text-muted-foreground" data-oid="ca3d4d6078">Vamos começar pelo básico.</p>
              </div>
              <div className="mt-ds-sm rounded-md border border-border bg-card p-ds-sm" data-oid="52f1d16d1f">
                <div className="flex justify-between" data-oid="0f7332525a">
                  <p className="font-label text-label font-bold text-foreground" data-oid="a78efcbc0f">Dir. Constitucional</p>
                  <p className="font-caption text-caption font-bold text-primary" data-oid="0224594115">Avançado</p>
                </div>
                <div className="mt-ds-xs h-2 rounded-full bg-muted" data-oid="962ec1ef07"><div className="h-full w-5/6 rounded-full bg-primary" data-oid="567ce69844" /></div>
                <p className="mt-ds-xs font-caption text-caption text-muted-foreground" data-oid="44bec4489a">Ponto forte: Fundamentos da República</p>
              </div>
              <p className="mt-ds-sm rounded-md bg-secondary p-ds-sm font-caption text-caption text-foreground" data-oid="5cc8554099">Sugestão: comece pelo básico, uma lição por dia. O resto vem.</p>
              <span className="mt-auto flex min-h-12 items-center justify-center rounded-lg bg-primary font-label text-label font-bold text-primary-foreground" data-oid="e43186ed91">Ver minha trilha</span>
            </div>
            <figcaption className="font-label text-label font-bold text-foreground" data-oid="bf57df2798">6. Mapa do ponto de partida</figcaption>
          </figure>

          <figure className="flex flex-col gap-ds-sm" data-oid="9962d0b048">
            <div className={frame} data-oid="aaaa3bfebd" data-oid-classname-dynamic="true">
              <p className="font-heading text-lg font-bold text-foreground" data-oid="c586220bda">Notícias</p>
              <div className="mt-ds-sm flex gap-ds-xs" data-oid="bb413b2700">
                <span className="rounded-full border-2 border-ring bg-secondary px-ds-sm py-ds-xs font-caption text-caption font-bold text-foreground" data-oid="124ee81e40">Tribunais</span>
                <span className="rounded-full border-2 border-input px-ds-sm py-ds-xs font-caption text-caption text-foreground" data-oid="d03a6f5d2c">Todas</span>
              </div>
              <p className="mt-ds-sm flex items-center gap-ds-xs font-caption text-caption text-muted-foreground" data-oid="a4801e11c5"><Info className="h-3 w-3" strokeWidth={2.4} data-oid="36867a1653" />Exemplos para testar o formato.</p>
              <div className="mt-ds-sm rounded-md border border-border bg-card p-ds-sm" data-oid="69ce8ee2a5">
                <p className="font-caption text-caption font-bold text-ring" data-oid="8cec93e0c0">Edital · 26/11</p>
                <p className="font-label text-label font-bold text-foreground" data-oid="fea71a42d8">Tribunal regional abre 120 vagas para técnico e analista</p>
              </div>
              <div className="mt-ds-sm rounded-md border border-border bg-card p-ds-sm" data-oid="e0e3dd73fe">
                <p className="font-caption text-caption font-bold text-ring" data-oid="e3b2fd2cdd">Resultado · 23/11</p>
                <p className="font-label text-label font-bold text-foreground" data-oid="847d331cc6">Banca divulga gabarito preliminar</p>
              </div>
              <div className="mt-ds-sm rounded-md border border-border bg-card p-ds-sm" data-oid="24c50e0d98">
                <p className="font-caption text-caption font-bold text-ring" data-oid="b2dbc98c0a">Dica de estudo · 22/11</p>
                <p className="font-label text-label font-bold text-foreground" data-oid="ef15ee8b19">Vírgula entre sujeito e verbo: o erro que mais cai</p>
              </div>
            </div>
            <figcaption className="font-label text-label font-bold text-foreground" data-oid="8ee3696b44">7. Aba Notícias</figcaption>
          </figure>

          <figure className="flex flex-col gap-ds-sm" data-oid="3876d5b102">
            <div className={frame} data-oid="a7cf878e07" data-oid-classname-dynamic="true">
              <GuideFace className="mx-auto w-20" />
              <p className="mt-ds-xs text-center font-heading text-lg font-bold text-foreground" data-oid="443b0247a3">Você</p>
              <p className="text-center font-caption text-caption text-muted-foreground" data-oid="384b2337a4">Carreira: Tribunais</p>
              <div className="mt-ds-sm grid grid-cols-3 gap-ds-xs" data-oid="8cf38e7853">
                <div className="rounded-md bg-card p-ds-xs text-center" data-oid="a93561013d">
                  <p className="font-display text-xl font-extrabold text-primary" data-oid="29272b81d4">25</p>
                  <p className="font-caption text-caption text-muted-foreground" data-oid="889d9583ea">XP</p>
                </div>
                <div className="rounded-md bg-card p-ds-xs text-center" data-oid="abaa211a5c">
                  <p className="font-display text-xl font-extrabold text-primary" data-oid="06e26fb2c9">1</p>
                  <p className="font-caption text-caption text-muted-foreground" data-oid="2ed3067933">dia</p>
                </div>
                <div className="rounded-md bg-card p-ds-xs text-center" data-oid="c74c9c5018">
                  <p className="font-display text-xl font-extrabold text-foreground" data-oid="8ed051fccf">0</p>
                  <p className="font-caption text-caption text-muted-foreground" data-oid="68bab24378">faróis</p>
                </div>
              </div>
              <p className="mt-ds-md font-label text-label font-bold text-foreground" data-oid="e0d699cb39">Conquistas · 2 de 6</p>
              <div className="mt-ds-xs grid grid-cols-2 gap-ds-xs" data-oid="ff2e86f817">
                <div className="rounded-md border border-primary/50 bg-card p-ds-xs" data-oid="ccfa7a4df1">
                  <Star className="h-4 w-4 fill-primary text-primary" strokeWidth={2.4} data-oid="9e6e9f5341" />
                  <p className="font-caption text-caption font-bold text-[#FFE2A3]" data-oid="b659d791ba">Primeiro passo</p>
                </div>
                <div className="rounded-md border border-primary/50 bg-card p-ds-xs" data-oid="e98d604d66">
                  <Star className="h-4 w-4 fill-primary text-primary" strokeWidth={2.4} data-oid="dd2402c3d2" />
                  <p className="font-caption text-caption font-bold text-[#FFE2A3]" data-oid="4ee9590ea7">Ponto de partida</p>
                </div>
                <div className="rounded-md border border-border bg-card p-ds-xs" data-oid="e6c11bce84">
                  <Lock className="h-4 w-4 text-muted-foreground" strokeWidth={2.4} data-oid="114a60770b" />
                  <p className="font-caption text-caption text-muted-foreground" data-oid="b22e5a9c1b">Uma semana acesa</p>
                </div>
                <div className="rounded-md border border-border bg-card p-ds-xs" data-oid="d39807b6db">
                  <Lock className="h-4 w-4 text-muted-foreground" strokeWidth={2.4} data-oid="b30b976cce" />
                  <p className="font-caption text-caption text-muted-foreground" data-oid="512805c61e">Pulo certo</p>
                </div>
              </div>
              <div className="mt-auto flex justify-around border-t border-border pt-ds-sm" data-oid="3cf3f138dd">
                <span className="flex flex-col items-center font-caption text-caption text-muted-foreground" data-oid="1839d55020"><Sun className="h-4 w-4" strokeWidth={2.4} data-oid="a7938ecbd9" />Trilha</span>
                <span className="flex flex-col items-center font-caption text-caption text-muted-foreground" data-oid="6db739c088"><CircleDot className="h-4 w-4" strokeWidth={2.4} data-oid="3d1e30ce52" />Revisar</span>
                <span className="flex flex-col items-center font-caption text-caption text-muted-foreground" data-oid="acc1c71a5a"><Info className="h-4 w-4" strokeWidth={2.4} data-oid="ad71f69857" />Notícias</span>
                <span className="flex flex-col items-center rounded-full bg-secondary px-ds-sm font-caption text-caption font-bold text-foreground" data-oid="596fe58878"><Star className="h-4 w-4" strokeWidth={2.4} data-oid="02cba06c74" />Você</span>
              </div>
            </div>
            <figcaption className="font-label text-label font-bold text-foreground" data-oid="45755171c5">8. Aba Você</figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
