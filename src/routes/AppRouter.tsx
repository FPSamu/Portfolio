import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { HomePage, NotFoundPage, ProjectPage } from '@/pages';
import { ROUTES } from '@/constants/routes';
import { ScrollToTop } from './ScrollToTop';

export function AppRouter() {
  return (
    // `basename` alinea el router con el `base` de Vite: en GitHub Pages
    // el sitio vive bajo /Portfolio/, no en la raíz del dominio.
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollToTop />
      <Routes>
        <Route path={ROUTES.home} element={<HomePage />} />
        <Route path={ROUTES.project()} element={<ProjectPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
