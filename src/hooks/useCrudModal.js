import { useState } from 'react';

/**
 * Controla um modal ligado a um registro.
 * `open()` sem id abre para um registro novo; `open(id)` abre para o registro informado.
 */
export const useCrudModal = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [recordId, setRecordId] = useState(null);

    const open = (id = null) => {
        setRecordId(id);
        setIsOpen(true);
    };

    const close = () => setIsOpen(false);

    return { isOpen, recordId, open, close };
};
