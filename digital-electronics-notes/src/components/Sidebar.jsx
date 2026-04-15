import React from 'react';
import { 
  Zap, 
  Binary, 
  Cpu, 
  Grid, 
  Layers, 
  Share2, 
  ToggleLeft,
  Divide
} from 'lucide-react';
import './Sidebar.css';

const Sidebar = ({ activeSection, setActiveSection }) => {
  const menuItems = [
    { id: 'intro', label: 'Introduction', icon: Zap },
    { id: 'boolean', label: 'Boolean Algebra', icon: Binary },
    { id: 'gates', label: 'Logic Gates', icon: Cpu },
    { id: 'simplification', label: 'K-Map & Minimization', icon: Grid },
    { id: 'arithmetic', label: 'Arithmetic Circuits', icon: Layers },
    { id: 'routing', label: 'Mux & Demux', icon: Share2 },
    { id: 'sequential', label: 'Flip-Flops', icon: ToggleLeft },
    { id: 'ics', label: 'Logic IC Reference', icon: Divide },
  ];

  return (
    <div className="sidebar glass">
      <div className="sidebar-header">
        <div className="logo-icon">
          <Binary size={24} className="neon-text-cyan" />
        </div>
        <h2 className="sidebar-title">Digital<span className="neon-text-cyan">Logix</span></h2>
      </div>
      
      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              className={`nav-item ${activeSection === item.id ? 'active' : ''}`}
              onClick={() => setActiveSection(item.id)}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <p className="text-secondary">© 2026 Electronics 101</p>
      </div>
    </div>
  );
};

export default Sidebar;
