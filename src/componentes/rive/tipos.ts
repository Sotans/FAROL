import type { ReactNode } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';

/** Props comuns do `AnimacaoRive` no celular e na web. */
export type PropsDaAnimacaoRive = {
  /** O `.riv`, via `require('@/../assets/rive/x.riv')`. */
  arquivo: number;
  /** Números do view model, por nome (ex.: `{ dias: 7 }`). */
  numeros?: Record<string, number>;
  /** Chamado quando o arquivo dispara o trigger `terminou` do view model. */
  aoTerminar?: () => void;
  /** O que aparece com "reduzir movimento" ou quando o arquivo falha. */
  reserva: ReactNode;
  /** Descrição para o leitor de tela. */
  rotulo: string;
  style?: StyleProp<ViewStyle>;
};

/** Nome do trigger de fim no view model dos arquivos `.riv` do FAROL. */
export const TRIGGER_DE_FIM = 'terminou';

/**
 * Nome da máquina de estados padrão dos arquivos `.riv` do FAROL. O runtime web só a toca quando
 * pedida pelo nome (sem nome, toca a primeira timeline); o do celular usa a padrão do arquivo.
 */
export const MAQUINA_PADRAO = 'Maquina';
