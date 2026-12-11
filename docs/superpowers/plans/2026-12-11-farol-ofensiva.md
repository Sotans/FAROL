# Farol da ofensiva Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Um `.riv` com o farol redesenhado em vetor que acende a ofensiva, tocando no catálogo
"Animações Rive" com o número de dias vindo do app.

**Architecture:** Projeto Rive `rive/ofensiva/` (RML escrito à mão, fonte Nunito), publicado em
`assets/rive/ofensiva.riv`. O app usa o `AnimacaoRive` existente, sem mudar o componente.

**Tech Stack:** Rive CLI 1.14.1 (RML), `AnimacaoRive`, Playwright (scratchpad) para a web.

**Spec:** `docs/superpowers/specs/2026-12-11-farol-ofensiva-design.md`

## Global Constraints

- Máquina padrão `Maquina`; trigger `terminou`; número `dias` (teste de convenção existente).
- Cores do farol atual: azul das listras e da cúpula `FF2F55D4`, branco `FFF2F4F8`, mar
  `FF1B2C5A`/`FF22386E`, céu transparente (o app dá o fundo), luz `cor.luz` do app.
- Poucas chaves com ease (saída `0.23 1 0.32 1`), nada de ease-in, mudança instantânea com `hold`.
- Desenhar à mão; nenhum script gera o RML.
- `rive <dir> --verify` e `rive inspect <dir> --summary` limpos depois de cada passe.

## Review Focus

1. Número grande (ex.: 1000 dias) ou 1 dia ("1 dia", sem "-1 = 0" estranho): o número cabe e o de
   ontem com 0 faz sentido.
2. `dias` chegando depois da carga (o app seta após o view model existir): o texto mostra o valor
   novo, não o padrão.
3. `terminou` dispara uma vez, e o estado aceso que segue fica em loop sem disparar de novo.
4. A vinheta da Rive (plano gratuito) atrasa a sequência em ~1 s: a contagem de `terminou` no E2E
   espera por isso.
5. Reduzir movimento: a reserva com a imagem `farol-aceso` e o texto aparece no lugar.

Os itens 1–3 são verificados com `--data` e `--data-dump-every` na Task 2; 2, 4 e 5 no E2E da
Task 3.

---

### Task 1: Desenho do farol

**Files:**

- Create: `rive/ofensiva/rive.yaml`, `rive/ofensiva/scene.rml`, `rive/ofensiva/Nunito.ttf`

- [ ] **Step 1:** passe 1, composição: artboard 360×520 com máquina `Maquina` vazia (um estado
      parado), mar, rocha, torre, varanda, lanterna e cúpula como formas sólidas.
      `--verify`/`inspect` limpos; captura mostra a silhueta do farol.
- [ ] **Step 2:** passe 2, detalhe: listras recortadas pela torre, porta, 3 janelas, grade,
      vidro e lâmpada, esfera, segunda onda, estrelas e lua, brilho e feixes (escondidos).
      Captura comparada lado a lado com `farol-apagado.webp`.
- [ ] **Step 3:** commit `feat: farol da ofensiva desenhado em vetor (Rive)`.

### Task 2: Animação, máquina de estados e dados

**Files:**

- Modify: `rive/ofensiva/scene.rml`

- [ ] **Step 1:** view model `Ofensiva` (`dias` número, `terminou` trigger com instância);
      textos "ontem" (`dias - 1`) e "hoje" (`dias`), rótulo "dias de ofensiva".
- [ ] **Step 2:** timelines `Acender` (~3,5 s, a sequência do desenho), `Aceso` (loop: feixes e
      brilho) e `Ondas` (loop, numa segunda camada da máquina). `Acender` → `Aceso` por exit time
      100%, com `terminou` disparado na entrada de `Aceso`.
- [ ] **Step 3:** `npx jest src/componentes/rive` → teste de convenção passa para `rive/ofensiva`.
- [ ] **Step 4:** `--data-dump-every=1 --advance=6s`: `terminou` dispara uma única vez, perto de
      3,5 s. Capturas em 0,3 / 1,0 / 1,5 / 2,2 / 3,5 / 5 s com `--data=dias=383`, e com `dias=1` e
      `dias=1000`.
- [ ] **Step 5:** commit `feat: animação de acender a ofensiva`.

### Task 3: Publicação e catálogo

**Files:**

- Create: `assets/rive/ofensiva.riv`
- Modify: `src/app/animacoes.tsx`

- [ ] **Step 1:** `rive rive/ofensiva --publish`; copiar para `assets/rive/ofensiva.riv`.
- [ ] **Step 2:** catálogo: seção "Acender a ofensiva" acima do teste, com `numeros={{ dias }}`,
      contagem de `terminou`, "Mais um dia" e "Tocar de novo"; reserva com a imagem `farol-aceso` e
      "N dias de ofensiva".
- [ ] **Step 3:** E2E web: canvas desenhado, `terminou` = 1 depois de ~5,5 s, o número muda com
      "Mais um dia", reduzir movimento mostra a reserva, sem erro no console; capturas para o
      fundador.
- [ ] **Step 4:** jest, tsc, lint e prettier verdes; commit `feat: farol da ofensiva no catálogo`.
