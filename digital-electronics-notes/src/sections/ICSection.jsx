import React from 'react';

const ICSection = () => {
  const commonICs = [
    { id: '7400', name: 'Quad 2-Input NAND' },
    { id: '7402', name: 'Quad 2-Input NOR' },
    { id: '7404', name: 'Hex Inverter (NOT)' },
    { id: '7408', name: 'Quad 2-Input AND' },
    { id: '7432', name: 'Quad 2-Input OR' },
    { id: '7486', name: 'Quad 2-Input XOR' },
    { id: '7410', name: 'Triple 3-Input NAND' },
    { id: '7420', name: 'Dual 4-Input NAND' },
  ];

  return (
    <div className="section">
      <h2 className="neon-text-cyan">Logic IC Reference</h2>
      <p className="intro-text">
        Common TTL 74-series Integrated Circuits used in digital logic design.
      </p>

      <div className="glass card">
        <div className="ic-table-container">
          <table className="ic-table">
            <thead>
              <tr>
                <th>IC Number</th>
                <th>Description / Gate Type</th>
                <th>Pin Count</th>
              </tr>
            </thead>
            <tbody>
              {commonICs.map((ic) => (
                <tr key={ic.id}>
                  <td><code className="neon-text-cyan">{ic.id}</code></td>
                  <td>{ic.name}</td>
                  <td>14 Pin DIP</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="glass card card-gradient" style={{ marginTop: '2rem' }}>
        <h3>Standard Pinout (Typical 14-pin)</h3>
        <ul style={{ marginTop: '1rem' }}>
          <li><strong>Pin 14:</strong> Vcc (+5V Supply)</li>
          <li><strong>Pin 7:</strong> GND (Ground)</li>
          <li><strong>Pins 1, 2, 4, 5, 9, 10, 12, 13:</strong> Inputs (Typical)</li>
          <li><strong>Pins 3, 6, 8, 11:</strong> Outputs (Typical)</li>
        </ul>
      </div>
    </div>
  );
};

export default ICSection;
