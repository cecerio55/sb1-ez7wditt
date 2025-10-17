import { useState } from 'react';
import Header from './components/Header';
import HomePage from './components/HomePage';
import CerpenPage from './components/CerpenPage';
import PuisiPage from './components/PuisiPage';
import PantunPage from './components/PantunPage';
import AnekdotPage from './components/AnekdotPage';
import KataPage from './components/KataPage';
import ResensiPage from './components/ResensiPage';
import ProfilPage from './components/ProfilPage';
import ExtrasPage from './components/ExtrasPage';
import SubmitPage from './components/SubmitPage';

function App() {
  const [currentSection, setCurrentSection] = useState('home');

  const handleNavigate = (section: string) => {
    setCurrentSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderSection = () => {
    switch (currentSection) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} />;
      case 'cerpen':
        return <CerpenPage />;
      case 'puisi':
        return <PuisiPage />;
      case 'pantun':
        return <PantunPage />;
      case 'anekdot':
        return <AnekdotPage />;
      case 'kata':
        return <KataPage />;
      case 'resensi':
        return <ResensiPage />;
      case 'profil':
        return <ProfilPage />;
      case 'extras':
        return <ExtrasPage />;
      case 'submit':
        return <SubmitPage />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen">
      <Header currentSection={currentSection} onNavigate={handleNavigate} />
      <main className="pt-20">{renderSection()}</main>
    </div>
  );
}

export default App;
