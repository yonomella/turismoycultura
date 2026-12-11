import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router';
import { Layout } from './components/Layout';
import { Inicio } from './pages/Inicio';
import { PaginaMunicipio } from './pages/PaginaMunicipio';
import { NoEncontrado } from './pages/NoEncontrado';
import { SesionProvider } from './services/sesion';
import './styles/global.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SesionProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Inicio />} />
            <Route path=":id" element={<PaginaMunicipio />} />
            <Route path="*" element={<NoEncontrado />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </SesionProvider>
  </StrictMode>,
);
