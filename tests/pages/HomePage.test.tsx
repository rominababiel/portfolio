import { fireEvent, render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { routes } from '@/routes/AppRouter';
import { profile } from '@/content/profile';
import { projects } from '@/content/projects';

beforeAll(() => {
  vi.stubGlobal('scrollTo', vi.fn());
});

function renderAt(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  return render(<RouterProvider router={router} />);
}

describe('HomePage', () => {
  it('muestra los cinco proyectos', () => {
    renderAt('/');
    for (const p of projects) {
      expect(screen.getByRole('link', { name: new RegExp(p.title) })).toBeInTheDocument();
    }
  });

  it('ofrece descargar el CV', () => {
    renderAt('/');
    const links = screen.getAllByRole('link', { name: /descargar cv|^cv/i });
    expect(links.length).toBeGreaterThan(0);
    expect(links[0]).toHaveAttribute('href', profile.cvPath);
    expect(links[0]).toHaveAttribute('download', profile.cvFileName);
  });

  it('enlaza a LinkedIn con la URL del perfil', () => {
    renderAt('/');
    expect(screen.getByRole('link', { name: /linkedin/i })).toHaveAttribute('href', profile.linkedin);
  });

  it('tiene el formulario de contacto y envía el mensaje', async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify({ ok: true }), { status: 200 }));
    vi.stubGlobal('fetch', fetchMock);
    renderAt('/');
    fireEvent.change(screen.getByLabelText('Nombre'), { target: { value: 'Ana López' } });
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'ana@ejemplo.com' } });
    fireEvent.change(screen.getByLabelText('Mensaje'), { target: { value: 'Hola, tenemos una búsqueda abierta.' } });
    fireEvent.click(screen.getByRole('button', { name: /enviar mensaje/i }));
    expect(await screen.findByText('Mensaje enviado.')).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledWith('/api/contact', expect.objectContaining({ method: 'POST' }));
    expect(document.body.textContent).not.toContain('@gmail.com');
  });
});
