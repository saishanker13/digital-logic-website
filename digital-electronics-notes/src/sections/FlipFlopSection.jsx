import React from 'react';

const FlipFlopSection = () => {
  const ffs = [
    { name: 'SR Flip-Flop', desc: 'Set-Reset: Basic memory, but has invalid (1,1) state.' },
    { name: 'JK Flip-Flop', desc: 'The universal flip-flop. (1,1) toggles the state.' },
    { name: 'D Flip-Flop', desc: 'Data/Delay: Output follows input at the clock edge.' },
    { name: 'T Flip-Flop', desc: 'Toggle: Output changes state whenever input is High.' }
  ];

  return (
    <div className="section">
      <h2 className="neon-text-purple">Flip-Flops</h2>
      <p className="intro-text">
        Flip-flops are the basic binary memory cells. They can store one bit of data (0 or 1).
      </p>

      <div className="grid-container">
        {ffs.map((ff, i) => (
          <div key={i} className="glass card">
            <h3>{ff.name}</h3>
            <p>{ff.desc}</p>
          </div>
        ))}
      </div>

      <div className="glass card" style={{ marginTop: '2rem' }}>
        <h3>Clock & Triggering</h3>
        <p>
          Sequential circuits use a <strong>Clock</strong> signal to synchronize state changes. 
          Flip-flops can be triggered by:
        </p>
        <ul style={{ marginTop: '1rem' }}>
          <li><strong>Rising Edge (Pos-edge):</strong> State changes when clock goes 0 → 1.</li>
          <li><strong>Falling Edge (Neg-edge):</strong> State changes when clock goes 1 → 0.</li>
        </ul>
      </div>
    </div>
  );
};

export default FlipFlopSection;
