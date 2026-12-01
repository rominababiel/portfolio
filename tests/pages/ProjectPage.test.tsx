import { render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { routes } from '@/routes/AppRouter';

beforeAll(() => {
  vi.stubGlobal('scrollTo', vi.fn());
});

function renderAt(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  return render(<RouterProvider router={router} />);
}

describe('ProjectPage', () => {
  it('muestra el detalle de un proyecto existente', () => {
    renderAt('/proyectos/miniblog-api');
    expect(screen.getByRole('heading', { level: 1, name: 'MiniBlog API' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /documentación/i })).toHaveAttribute(
      'href',
      'https://miniblog-api-production-9b50.up.railway.app/docs',
    );
  });

  it('muestra la página 404 con un slug inexistente', () => {
    renderAt('/proyectos/no-existe');
    expect(screen.getByRole('heading', { level: 1, name: 'Página no encontrada' })).toBeInTheDocument();
  });
});
