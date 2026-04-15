import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import Sidebar from './components/Sidebar';
import Preloader from './components/Preloader';
import Intro from './sections/Intro';
import BooleanAlgebra from './sections/BooleanAlgebra';
import LogicGates from './sections/LogicGates';
import KMapSection from './sections/KMapSection';
import ArithmeticSection from './sections/ArithmeticSection';
import RoutingSection from './sections/RoutingSection';
import FlipFlopSection from './sections/FlipFlopSection';
import ICSection from './sections/ICSection';
import './App.css';

function App() {
  const [activeSection, setActiveSection] = useState('intro');
  const [loading, setLoading] = useState(true);

  // Trigger content reveal after intro animation duration
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 3500);
    return () => clearTimeout(timer);
  }, []);

  const renderContent = () => {
    switch (activeSection) {
      case 'intro': return <Intro />;
      case 'boolean': return <BooleanAlgebra />;
      case 'gates': return <LogicGates />;
      case 'simplification': return <KMapSection />;
      case 'arithmetic': return <ArithmeticSection />;
      case 'routing': return <RoutingSection />;
      case 'sequential': return <FlipFlopSection />;
      case 'ics': return <ICSection />;
      default: return <Intro />;
    }
  };

  return (
    <div className="app-layout">
      <AnimatePresence mode="wait">
        {loading && (
          <Preloader 
            key="preloader" 
            onComplete={() => setLoading(false)} 
          />
        )}
      </AnimatePresence>
      
      {!loading && (
        <div className="main-wrap animate-fade-in" key="main">
          <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />
          <main className="content-area">
            <div className="container">
              {renderContent()}
            </div>
          </main>
        </div>
      )}
    </div>
  );
}

export default App;
