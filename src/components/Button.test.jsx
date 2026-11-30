import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import Button from './Button';

describe('Button', () => {
    it('por padrão é type="button" e não envia formulário', async () => {
        const onSubmit = vi.fn((e) => e.preventDefault());
        render(
            <form onSubmit={onSubmit}>
                <Button>Cancelar</Button>
            </form>,
        );

        await userEvent.click(screen.getByRole('button', { name: 'Cancelar' }));

        expect(screen.getByRole('button')).toHaveAttribute('type', 'button');
        expect(onSubmit).not.toHaveBeenCalled();
    });

    it('com htmlType="submit" envia o formulário', async () => {
        const onSubmit = vi.fn((e) => e.preventDefault());
        render(
            <form onSubmit={onSubmit}>
                <Button htmlType="submit">Salvar</Button>
            </form>,
        );

        await userEvent.click(screen.getByRole('button', { name: 'Salvar' }));

        expect(onSubmit).toHaveBeenCalled();
    });

    it('usa a variant como classe e repassa o clique', async () => {
        const onClick = vi.fn();
        render(
            <Button variant="delete-button" onClick={onClick}>
                Excluir
            </Button>,
        );

        await userEvent.click(screen.getByRole('button', { name: 'Excluir' }));

        expect(screen.getByRole('button')).toHaveClass('delete-button');
        expect(onClick).toHaveBeenCalled();
    });
});
