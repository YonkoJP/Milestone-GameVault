import { BrowserRouter, Routes, Route } from 'react-router';

import Navbar from './components/Navbar';
import Home from './pages/Home';
import GameList from './pages/GameList';
import GameDetails from './pages/GameDetails';
import GameForm from './pages/GameForm';

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <main className="container py-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/games" element={<GameList />} />
          <Route path="/games/new" element={<GameForm />} />
          <Route path="/games/:id" element={<GameDetails />} />
          <Route path="/games/:id/edit" element={<GameForm />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
