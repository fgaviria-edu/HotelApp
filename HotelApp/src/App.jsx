import { useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import Menu from './components/Menu';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';
import OursPage from './pages/OursPage';
import RoomsPage from './pages/RoomsPage';
import InfoRoomPage from './pages/InfoRoomPage';
import RoomDetail from "./components/RoomDetail"; 
import RoomDetailPage from './pages/RoomDetailPage';


function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Menu />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/ours" element={<OursPage />} />
        <Route path="/rooms" element={<RoomsPage />} />
        <Route path="/rooms/:id" element={<InfoRoomPage />} />
        <Route path="/room/:id" element={<RoomDetail />} />
        <Route path="*" element={<NotFoundPage />} />
        <Route path="/roomdetailpage" element={<RoomDetailPage />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;

