import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import Button from './Button';

describe('Button', () => {
    it('por padrão é type="button" e não tem classe', () => {
        render(<Button>Ok</Button>);

        const button = screen.getByRole('button', { name: 'Ok' });
        expect(button).toHaveAttribute('type', 'button');
        expect(button).not.toHaveAttribute('class');
    });

    it('usa variant como classe e htmlType como type', () => {
        render(
            <Button variant="delete-button" htmlType="submit">
                Excluir
            </Button>,
        );

        const button = screen.getByRole('button', { name: 'Excluir' });
        expect(button).toHaveClass('delete-button');
        expect(button).toHaveAttribute('type', 'submit');
    });

    it('chama onClick ao clicar', async () => {
        const onClick = vi.fn();
        render(<Button onClick={onClick}>Ok</Button>);

        await userEvent.click(screen.getByRole('button', { name: 'Ok' }));

        expect(onClick).toHaveBeenCalledTimes(1);
    });
});
