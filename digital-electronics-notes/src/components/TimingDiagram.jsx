import React from 'react';

const TimingDiagram = ({ data }) => {
  // data: { labels: ['A', 'B', 'Y'], patterns: [[0,1,0,1], [0,0,1,1], [0,0,0,1]] }
  const segments = [0, 1, 2, 3];
  const stepWidth = 60;
  const height = 40;
  const gap = 20;

  return (
    <div className="timing-diagram glass">
      <svg width={segments.length * stepWidth + 40} height={(data.labels.length * (height + gap))}>
        {data.labels.map((label, i) => {
          const yOffset = i * (height + gap);
          const pattern = data.patterns[i];

          // Draw baseline
          const path = pattern.reduce((acc, val, idx) => {
            const x = idx * stepWidth;
            const y = val === 1 ? 5 : height - 5;
            if (idx === 0) return `M ${x} ${y}`;
            
            // Vertical transition if value changed
            const prevY = pattern[idx - 1] === 1 ? 5 : height - 5;
            const vertical = prevY !== y ? `V ${y}` : '';
            return `${acc} ${vertical} H ${x + stepWidth}`;
          }, "");

          return (
            <g key={label} transform={`translate(30, ${yOffset})`}>
              <text x="-25" y={height/2 + 5} className="diagram-label" fill="var(--text-secondary)" fontSize="12">
                {label}
              </text>
              <path 
                d={path} 
                fill="none" 
                stroke={label === 'Y' ? 'var(--accent-cyan)' : 'var(--text-secondary)'} 
                strokeWidth="2"
                className="waveform-path"
              />
              {/* Grid lines */}
              {segments.map(s => (
                <line 
                  key={s} 
                  x1={s * stepWidth} y1="0" x2={s * stepWidth} y2={height} 
                  stroke="rgba(255,255,255,0.05)" strokeDasharray="2,2" 
                />
              ))}
            </g>
          );
        })}
      </svg>
    </div>
  );
};

export default TimingDiagram;
