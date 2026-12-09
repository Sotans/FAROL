export type QuestionKind = "choice" | "order" | "ruler" | "venn" | "law"

export type Question = {
  id: string
  label: string
  kind: QuestionKind
  prompt: string
  options: string[]
  correct: string
  hint: string
  explain: string
  trap: string
}

export const questions: Question[] = [
  {
    id: "ce",
    label: "Certo ou errado",
    kind: "choice",
    prompt: "Certo ou errado? Não se usa vírgula entre o sujeito e o verbo da oração.",
    options: ["Certo", "Errado"],
    correct: "Certo",
    hint: "Pense no núcleo da oração: quem faz e o que faz.",
    explain: "Sujeito e verbo formam o núcleo da oração e não se separam por vírgula, mesmo quando o sujeito é longo.",
    trap: "Sujeito comprido “pede” uma pausa na leitura, mas pausa não é vírgula.",
  },
  {
    id: "me",
    label: "Múltipla escolha",
    kind: "choice",
    prompt: "Em qual frase a vírgula é obrigatória?",
    options: ["Bom dia, candidatos.", "O mês de março chegou.", "O rio Amazonas é extenso."],
    correct: "Bom dia, candidatos.",
    hint: "Procure alguém sendo chamado diretamente.",
    explain: "“Candidatos” é vocativo, e o vocativo sempre vem isolado por vírgula.",
    trap: "As bancas misturam vocativo e aposto. Vocativo chama; aposto explica.",
  },
  {
    id: "ord",
    label: "Ordenar",
    kind: "order",
    prompt: "Monte a frase.",
    options: ["começa agora.", "a prova", "Senhores candidatos,"],
    correct: "Senhores candidatos, a prova começa agora.",
    hint: "O vocativo abre a frase.",
    explain: "O vocativo no início vem seguido de vírgula; depois, sujeito e verbo seguem juntos.",
    trap: "Com o vocativo no início, a vírgula vem depois dele — nunca antes do verbo.",
  },
  {
    id: "reg",
    label: "Régua (arrastar)",
    kind: "ruler",
    prompt: "Um curso custa R$ 80 e está com 25% de desconto. Arraste o marcador até o preço final.",
    options: [],
    correct: "60",
    hint: "25% de 80 é um quarto de 80.",
    explain: "25% de 80 = 20. Preço final: 80 − 20 = R$ 60.",
    trap: "Muita gente marca R$ 20, o valor do desconto, e não o preço final.",
  },
  {
    id: "venn",
    label: "Diagrama de Venn",
    kind: "venn",
    prompt: "“Todo fiscal é servidor.” Toque na região do diagrama que, com certeza, está vazia.",
    options: ["Só fiscal", "Fiscal e servidor", "Só servidor"],
    correct: "Só fiscal",
    hint: "Pode existir um fiscal fora do círculo dos servidores?",
    explain: "Se todo fiscal é servidor, não sobra fiscal fora do conjunto dos servidores: “só fiscal” fica vazio.",
    trap: "“Todo A é B” não garante que todo B seja A — “só servidor” pode ter gente.",
  },
  {
    id: "lei",
    label: "Lacuna na lei",
    kind: "law",
    prompt: "Qual palavra completa o inciso?",
    options: ["inclusive", "salvo", "somente"],
    correct: "salvo",
    hint: "O trecho seguinte lista exceções.",
    explain: "CF, art. 5º, XI: ninguém pode entrar sem consentimento, “salvo” em flagrante, desastre, socorro ou, de dia, por ordem judicial.",
    trap: "“Durante o dia” vale só para a determinação judicial — detalhe que a banca adora.",
  },
]

export const otherTypes = [
  "Completar (lacuna)",
  "Identifique o erro",
  "Ligar pares",
  "Proporção com fichas",
  "Combinatória",
  "Tabela-verdade",
  "Montar a frase",
  "Grade de associação",
  "Passo a passo",
  "Caso concreto",
  "Certo, errado e corrige",
  "Classificar em colunas",
]
