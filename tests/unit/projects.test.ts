/// <reference types="node" />
import { existsSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { profile } from '@/content/profile';
import { projects } from '@/content/projects';

const publicDir = path.resolve(process.cwd(), 'public');
const inPublic = (publicPath: string) => path.join(publicDir, publicPath);

describe('contenido: proyectos', () => {
  it('hay exactamente 5 proyectos', () => {
    expect(projects).toHaveLength(5);
  });

  it('los slugs son únicos y están en kebab-case', () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) {
      expect(slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    }
  });

  it.each(projects.map((p) => [p.slug, p] as const))('%s tiene links y métricas válidos', (_slug, project) => {
    expect(project.links.length).toBeGreaterThanOrEqual(1);
    expect(project.metrics).toHaveLength(3);
    for (const link of project.links) {
      expect(link.href).toMatch(/^https:\/\//);
    }
  });

  it('el primer link es el principal según el tipo de proyecto', () => {
    for (const project of projects) {
      const expected = project.slug === 'github-mcp-server' ? ['Código'] : ['Ver aplicación', 'Documentación'];
      expect(expected).toContain(project.links[0].label);
    }
  });

  it.each(projects.map((p) => [p.slug, p.image.src] as const))('%s tiene su imagen en public (%s)', (_slug, src) => {
    expect(src).toMatch(/^\/images\/projects\//);
    expect(existsSync(inPublic(src))).toBe(true);
  });
});

describe('contenido: perfil', () => {
  it('los enlaces a redes usan https', () => {
    expect(profile.linkedin).toMatch(/^https:\/\//);
    expect(profile.github).toMatch(/^https:\/\//);
  });

  it('el CV existe en public', () => {
    expect(existsSync(inPublic(profile.cvPath))).toBe(true);
  });
});
