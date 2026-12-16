import { createContext, useContext } from 'react';
import { ui, type Locale, type UiStrings } from './ui';

/** Idioma da página atual. O `Layout` de cada árvore de rotas fornece o valor. */
export const LocaleContext = createContext<Locale>('pt');

export function useLocale(): Locale {
  return useContext(LocaleContext);
}

/** Textos fixos da interface no idioma atual. */
export function useUi(): UiStrings {
  return ui[useLocale()];
}
