import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { HomePage, NotFoundPage, ProjectPage } from '@/pages';
import { ROUTES } from '@/constants/routes';
import { ScrollToTop } from './ScrollToTop';

export function AppRouter() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path={ROUTES.home} element={<HomePage />} />
        <Route path={ROUTES.project()} element={<ProjectPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
