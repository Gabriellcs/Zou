import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import AnimalsPage from './pages/AnimalsPage';
import AnimalsCreatePage from './pages/AnimalsCreatePage';
import AnimalsEditPage from './pages/AnimalsEditPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rotas Inexistentes */}
        <Route path="*" element={<Home />} />

        {/* Página Inicial */}
        <Route path="/" element={<Home />} />

        {/* Páginas Animais */}
        <Route path="/animals" element={<AnimalsPage />} />
        <Route path="/animals/new" element={<AnimalsCreatePage />} />
        <Route path="/animals/edit/:id" element={<AnimalsEditPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
