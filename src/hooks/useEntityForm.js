import { useEffect } from 'react';
import { useFormFields } from './useFormFields';

/**
 * Estado e persistência de um formulário de cadastro.
 * `api` precisa ter getById(id), create(values) e update(id, values).
 * `api` e `emptyValues` devem ser constantes de módulo para não recarregar a cada render.
 */
export const useEntityForm = (api, entityId, emptyValues) => {
    const [values, handleChange, setValues] = useFormFields(emptyValues);
    const isEditing = Boolean(entityId);

    useEffect(() => {
        if (!entityId) {
            return;
        }

        api.getById(entityId).then(setValues);
    }, [api, entityId, setValues]);

    const save = () => (isEditing ? api.update(entityId, values) : api.create(values));

    const reset = () => setValues(emptyValues);

    return { values, handleChange, save, reset, isEditing };
};
