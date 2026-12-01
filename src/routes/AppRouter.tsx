import { createBrowserRouter, createHashRouter, type RouteObject } from 'react-router';
import { HomePage } from '@/pages/HomePage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { ProjectPage } from '@/pages/ProjectPage';
import { Layout } from '@/components/layout/Layout';
import { ROUTES } from './paths';

export const routes: RouteObject[] = [
  {
    path: ROUTES.home,
    Component: Layout,
    children: [
      { index: true, Component: HomePage },
      { path: 'proyectos/:slug', Component: ProjectPage },
      { path: '*', Component: NotFoundPage },
    ],
  },
];

export const router =
  import.meta.env.VITE_ROUTER === 'hash' ? createHashRouter(routes) : createBrowserRouter(routes);
