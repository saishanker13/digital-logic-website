import React from 'react';

const ArithmeticSection = () => {
  return (
    <div className="section">
      <h2 className="neon-text-purple">Arithmetic Circuits</h2>
      <p className="intro-text">
        Arithmetic circuits are used to perform mathematical operations like addition and subtraction 
        on binary numbers.
      </p>

      <div className="gates-grid">
        <div className="glass card">
          <h3>Half Adder</h3>
          <p>Adds two single binary bits and produces Sum and Carry.</p>
          <div className="formula-box" style={{ margin: '1rem 0' }}>
            <code>Sum = A ⊕ B</code>
            <code>Carry = A · B</code>
          </div>
          <table>
            <thead><tr><th>A</th><th>B</th><th>S</th><th>C</th></tr></thead>
            <tbody>
              <tr><td>0</td><td>0</td><td>0</td><td>0</td></tr>
              <tr><td>0</td><td>1</td><td>1</td><td>0</td></tr>
              <tr><td>1</td><td>0</td><td>1</td><td>0</td></tr>
              <tr><td>1</td><td>1</td><td>0</td><td>1</td></tr>
            </tbody>
          </table>
        </div>

        <div className="glass card">
          <h3>Full Adder</h3>
          <p>Adds three binary bits (including a Carry In) and produces Sum and Carry Out.</p>
          <div className="formula-box" style={{ margin: '1rem 0' }}>
            <code>Sum = A ⊕ B ⊕ Cin</code>
            <code>Cout = AB + BCin + ACin</code>
          </div>
          <p className="text-secondary" style={{ fontSize: '0.85rem' }}>
            Essential for ripple carry adders used in multi-bit addition.
          </p>
        </div>
      </div>

      <div className="glass card" style={{ marginTop: '2rem' }}>
        <h3>Half & Full Subtractor</h3>
        <p>
          Similar to adders, subtractors perform binary subtraction. 
          The Half Subtractor produces <strong>Difference</strong> and <strong>Borrow</strong>.
        </p>
        <div className="formula-box" style={{ marginTop: '1rem' }}>
          <code>Diff = A ⊕ B</code>
          <code>Borrow = A' · B</code>
        </div>
      </div>
    </div>
  );
};

export default ArithmeticSection;
