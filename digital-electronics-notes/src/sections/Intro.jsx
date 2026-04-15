import React from 'react';

const Intro = () => {
  return (
    <div className="section-intro">
      <header className="hero-header">
        <h1 className="neon-text-cyan">Fundamentals of Digital Electronics</h1>
        <p className="subtitle">Master the building blocks of the digital age.</p>
      </header>

      <div className="grid-container">
        <div className="glass card animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <h3>What is Digital Electronics?</h3>
          <p>
            Digital electronics is a field of electronics involving the study of digital signals 
            and the engineering of devices that use or produce them. Unlike analog signals, 
            digital signals have two discrete levels: 0 (Low) and 1 (High).
          </p>
        </div>

        <div className="glass card animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <h3>Key Concepts</h3>
          <ul>
            <li><strong>Binary System:</strong> Base-2 positional numbering system.</li>
            <li><strong>Logic Levels:</strong> Representation of 0 and 1 using voltage.</li>
            <li><strong>Combinational Logic:</strong> Output depends only on current inputs.</li>
            <li><strong>Sequential Logic:</strong> Output depends on current inputs and past states (Memory).</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Intro;
