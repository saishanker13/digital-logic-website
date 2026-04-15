import React from 'react';

const BooleanAlgebra = () => {
  const laws = [
    { name: 'Commutative Law', formulas: ['A + B = B + A', 'A · B = B · A'] },
    { name: 'Associative Law', formulas: ['A + (B + C) = (A + B) + C', 'A · (B · C) = (A · B) · C'] },
    { name: 'Distributive Law', formulas: ['A · (B + C) = (A · B) + (A · C)', 'A + (B · C) = (A + B) · (A + C)'] },
    { name: 'Identity Law', formulas: ['A + 0 = A', 'A · 1 = A'] },
    { name: 'Null Law', formulas: ['A + 1 = 1', 'A · 0 = 0'] },
    { name: 'Idempotent Law', formulas: ['A + A = A', 'A · A = A'] },
    { name: 'Involution Law', formulas: ['(A\')\' = A'] },
    { name: 'Complement Law', formulas: ['A + A\' = 1', 'A · A\' = 0'] },
  ];

  return (
    <div className="section">
      <h2 className="neon-text-purple">Boolean Algebra</h2>
      <p className="intro-text">
        Boolean algebra is the branch of algebra in which the values of the variables 
        are the truth values <strong>true</strong> (1) and <strong>false</strong> (0).
      </p>

      <div className="glass card">
        <h3>Fundamental Laws</h3>
        <div className="laws-grid">
          {laws.map((law, index) => (
            <div key={index} className="law-item">
              <span className="law-name">{law.name}</span>
              <div className="formula-box">
                {law.formulas.map((f, i) => (
                  <code key={i}>{f}</code>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="glass card" style={{ marginTop: '1.5rem' }}>
        <h3>De Morgan's Theorems</h3>
        <div className="demorgan-box">
          <div className="theorem">
            <p><strong>First Theorem:</strong> The complement of a sum is equal to the product of the complements.</p>
            <code>(A + B)' = A' · B'</code>
          </div>
          <div className="theorem" style={{ marginTop: '1rem' }}>
            <p><strong>Second Theorem:</strong> The complement of a product is equal to the sum of the complements.</p>
            <code>(A · B)' = A' + B'</code>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BooleanAlgebra;
