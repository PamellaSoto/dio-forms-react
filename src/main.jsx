import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import * as ReactRouter from 'react-router-dom';

import './index.css';
import Home from './pages/Home.jsx';
import Cadastro from './pages/Cadastro.jsx';
import Login from './pages/Login.jsx';

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ReactRouter.BrowserRouter>
      <ReactRouter.Routes>
        <ReactRouter.Route path="/" element={<Home />} />
        <ReactRouter.Route path="/login" element={<Login />} />
        <ReactRouter.Route path="/cadastro" element={<Cadastro />} />
      </ReactRouter.Routes>
    </ReactRouter.BrowserRouter>
  </StrictMode>
);
