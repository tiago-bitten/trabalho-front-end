import { useReducer } from 'react';

/** Devolve [versão, recarregar]: use a versão como dependência do efeito que busca os dados. */
export const useReload = () => useReducer((version) => version + 1, 0);
