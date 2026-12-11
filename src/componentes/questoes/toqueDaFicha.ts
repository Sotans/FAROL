import { createContext } from 'react';
import type { SharedValue } from 'react-native-reanimated';

/**
 * A posição da face da ficha que está sob o dedo, fornecida pelo `Arrastavel`. Fora dele
 * (ficha parada, fantasma do arraste) não há contexto e a ficha nunca afunda.
 */
export const ToqueDaFicha = createContext<SharedValue<number> | null>(null);
