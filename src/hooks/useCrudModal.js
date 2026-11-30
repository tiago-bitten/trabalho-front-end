import { useState } from 'react';

const CLOSED = { isOpen: false, selectedId: null };

/**
 * Controla um modal ligado a um registro.
 * open() abre sem registro (novo); open(id) abre para o registro informado.
 */
export const useCrudModal = () => {
    const [state, setState] = useState(CLOSED);

    const open = (id = null) => setState({ isOpen: true, selectedId: id });
    const close = () => setState(CLOSED);

    return { ...state, open, close };
};
