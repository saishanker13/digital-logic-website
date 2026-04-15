import React from 'react';

const RoutingSection = () => {
  return (
    <div className="section">
      <h2 className="neon-text-cyan">Multiplexers & Demultiplexers</h2>
      <p className="intro-text">
        These circuits are essential for data routing and signal selection in digital systems.
      </p>

      <div className="grid-container">
        <div className="glass card">
          <h3>Multiplexer (MUX)</h3>
          <p className="badge Universal" style={{ width: 'fit-content', marginBottom: '1rem' }}>Data Selector</p>
          <p>
            A circuit that selects one out of many inputs and routes it to a single output. 
            Selection is controlled by <strong>Select Lines</strong>.
          </p>
          <div className="formula-box" style={{ margin: '1rem 0' }}>
            <p>For n select lines, there can be 2<sup>n</sup> inputs.</p>
            <code>Example: 4:1 MUX (2 select lines)</code>
          </div>
        </div>

        <div className="glass card">
          <h3>Demultiplexer (DEMUX)</h3>
          <p className="badge Basic" style={{ width: 'fit-content', marginBottom: '1rem' }}>Data Distributor</p>
          <p>
            The reverse of a MUX. It takes a single input and routes it to one of many outputs 
            based on select lines.
          </p>
          <div className="formula-box" style={{ margin: '1rem 0' }}>
            <code>Relationship: Outputs = 2<sup>Select Lines</sup></code>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoutingSection;
