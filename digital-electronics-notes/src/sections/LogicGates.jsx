import React from 'react';
import TimingDiagram from '../components/TimingDiagram';
import * as Symbols from '../components/GateSymbols';

const GateCard = ({ name, type, symbolComp: SymbolComp, expression, truthTable, timingData }) => {
  return (
    <div className="glass card gate-card animate-fade-in">
      <div className="gate-header">
        <span className={`badge ${type}`}>{type}</span>
        <h3>{name} Gate</h3>
      </div>
      
      <div className="gate-visual-grid">
        <div className="symbol-section">
          <div className="symbol-container neon-text-cyan">
            <SymbolComp />
          </div>
          <code className="expression-code">{expression}</code>
        </div>
        
        <div className="table-section">
          <h4>Truth Table</h4>
          <table>
            <thead>
              <tr>
                <th>A</th>
                <th>B</th>
                <th>Y</th>
              </tr>
            </thead>
            <tbody>
              {truthTable.map((row, i) => (
                <tr key={i}>
                  <td>{row[0]}</td>
                  <td>{row[1]}</td>
                  <td><strong className={row[2] === 1 ? 'neon-text-cyan' : ''}>{row[2]}</strong></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="timing-section">
        <h4>Timing Diagram</h4>
        <TimingDiagram data={timingData} />
      </div>
    </div>
  );
};

const LogicGates = () => {
  const gates = [
    {
      name: 'AND',
      type: 'Basic',
      symbolComp: Symbols.ANDSymbol,
      expression: 'Y = A · B',
      truthTable: [[0,0,0], [0,1,0], [1,0,0], [1,1,1]],
      timingData: { labels: ['A', 'B', 'Y'], patterns: [[0,1,0,1], [0,0,1,1], [0,0,0,1]] }
    },
    {
      name: 'OR',
      type: 'Basic',
      symbolComp: Symbols.ORSymbol,
      expression: 'Y = A + B',
      truthTable: [[0,0,0], [0,1,1], [1,0,1], [1,1,1]],
      timingData: { labels: ['A', 'B', 'Y'], patterns: [[0,1,0,1], [0,0,1,1], [0,1,1,1]] }
    },
    {
      name: 'NOT',
      type: 'Basic',
      symbolComp: Symbols.NOTSymbol,
      expression: 'Y = A\'',
      truthTable: [[0,'-',1], [1,'-',0]],
      timingData: { labels: ['A', 'Y'], patterns: [[0,1,0,1], [1,0,1,0]] }
    },
    {
      name: 'NAND',
      type: 'Universal',
      symbolComp: Symbols.NANDSymbol,
      expression: 'Y = (A · B)\'',
      truthTable: [[0,0,1], [0,1,1], [1,0,1], [1,1,0]],
      timingData: { labels: ['A', 'B', 'Y'], patterns: [[0,1,0,1], [0,0,1,1], [1,1,1,0]] }
    },
    {
      name: 'NOR',
      type: 'Universal',
      symbolComp: Symbols.NORSymbol,
      expression: 'Y = (A + B)\'',
      truthTable: [[0,0,1], [0,1,0], [1,0,0], [1,1,0]],
      timingData: { labels: ['A', 'B', 'Y'], patterns: [[0,1,0,1], [0,0,1,1], [1,0,0,0]] }
    },
    {
      name: 'XOR',
      type: 'Special',
      symbolComp: Symbols.XORSymbol,
      expression: 'Y = A ⊕ B',
      truthTable: [[0,0,0], [0,1,1], [1,0,1], [1,1,0]],
      timingData: { labels: ['A', 'B', 'Y'], patterns: [[0,1,0,1], [0,0,1,1], [0,1,1,0]] }
    },
    {
      name: 'XNOR',
      type: 'Special',
      symbolComp: Symbols.XNORSymbol,
      expression: 'Y = (A ⊕ B)\'',
      truthTable: [[0,0,1], [0,1,0], [1,0,0], [1,1,1]],
      timingData: { labels: ['A', 'B', 'Y'], patterns: [[0,1,0,1], [0,0,1,1], [1,0,0,1]] }
    }
  ];

  return (
    <div className="section">
      <h2 className="neon-text-cyan">Logic Gates</h2>
      <p className="intro-text">
        Logic gates are the basic building blocks of any digital system. 
        Each gate implements a specific Boolean function.
      </p>

      <div className="gates-display-list">
        {gates.map((gate, i) => (
          <GateCard key={i} {...gate} />
        ))}
      </div>
    </div>
  );
};

export default LogicGates;
