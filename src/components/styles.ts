/** Classes compartilhadas: visual retrô impresso (bordas pretas, sombra carimbada, sem arredondar). */
const focus = 'focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink';

const buttonBase = `inline-flex items-center justify-center border-2 border-ink px-4 py-2 font-mono text-sm font-bold uppercase tracking-wide text-ink shadow-[3px_3px_0_0_var(--color-ink)] transition-transform hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0_0_var(--color-ink)] motion-reduce:transition-none ${focus}`;

export const buttonPrimary = `${buttonBase} bg-brand`;

export const buttonSecondary = `${buttonBase} bg-white`;

export const textLink = `font-semibold text-brand-dark underline decoration-2 underline-offset-3 hover:text-ink ${focus}`;

export const card = 'border-2 border-ink bg-white shadow-[6px_6px_0_0_var(--color-ink)]';

/** Rótulo monoespaçado em caixa alta. */
export const label = 'font-mono text-xs font-bold uppercase tracking-widest';
