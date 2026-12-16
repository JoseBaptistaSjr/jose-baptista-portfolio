import { Route, Routes } from 'react-router';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { NotFound } from './pages/NotFound';
import { ProjectPage } from './pages/ProjectPage';

/**
 * Português na raiz (`/`, `/projetos/:slug`) e inglês sob `/en` (`/en`, `/en/projects/:slug`).
 * Sem redirecionar pelo idioma do navegador: o idioma muda só pelo botão do cabeçalho.
 *
 * A `key` por idioma faz a troca de idioma montar a página de novo em vez de atualizar o texto
 * no lugar: a tradução automática do Chrome substitui os nós de texto, e uma atualização in-place
 * deixaria o texto antigo preso na tela.
 */
export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout key="pt" locale="pt" />}>
        <Route index element={<Home />} />
        <Route path="projetos/:slug" element={<ProjectPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
      <Route path="en" element={<Layout key="en" locale="en" />}>
        <Route index element={<Home />} />
        <Route path="projects/:slug" element={<ProjectPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
