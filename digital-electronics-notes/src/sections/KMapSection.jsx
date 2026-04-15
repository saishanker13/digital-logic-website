import React from 'react';

const KMapSection = () => {
  return (
    <div className="section">
      <h2 className="neon-text-cyan">K-Map & Simplification</h2>
      <p className="intro-text">
        The Karnaugh map (K-map) is a method of simplifying Boolean algebra expressions. 
        It reduces the need for extensive calculations by taking advantage of human pattern-recognition.
      </p>

      <div className="grid-container">
        <div className="glass card">
          <h3>Simplification Steps</h3>
          <ul>
            <li>Group the 1s in the map.</li>
            <li>Grouping should be in powers of 2 (1, 2, 4, 8...).</li>
            <li>Groups should be as large as possible.</li>
            <li>Identify the variables that remain constant in each group.</li>
          </ul>
        </div>

        <div className="glass card">
          <h3>Gray Coding</h3>
          <p>
            K-maps use Gray code for row and column headings. Gray code ensures that only one 
            variable changes between adjacent cells.
          </p>
          <div className="formula-box" style={{ marginTop: '1rem' }}>
            <code>2-Variable: 0, 1</code>
            <code>3-Variable: 00, 01, 11, 10</code>
          </div>
        </div>
      </div>

      <div className="glass card" style={{ marginTop: '2rem' }}>
        <h3>Don't Care Conditions (X)</h3>
        <p>
          In some logic circuits, certain input combinations never occur or the output 
          for certain combinations doesn't matter. These are called "Don't care" conditions, 
          denoted by an 'X'. They can be treated as either 0 or 1 to form larger groups 
          and simplify the expression further.
        </p>
      </div>
    </div>
  );
};

export default KMapSection;
