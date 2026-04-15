import React from 'react';

export const ANDSymbol = () => (
  <svg width="100" height="60" viewBox="0 0 100 60">
    <path d="M 10 10 L 50 10 C 75 10, 75 50, 50 50 L 10 50 Z" fill="none" stroke="currentColor" strokeWidth="2" />
    <line x1="0" y1="20" x2="10" y2="20" stroke="currentColor" strokeWidth="2" />
    <line x1="0" y1="40" x2="10" y2="40" stroke="currentColor" strokeWidth="2" />
    <line x1="70" y1="30" x2="100" y2="30" stroke="currentColor" strokeWidth="2" />
  </svg>
);

export const ORSymbol = () => (
  <svg width="100" height="60" viewBox="0 0 100 60">
    <path d="M 10 10 C 25 10, 25 50, 10 50 C 40 50, 80 50, 80 30 C 80 10, 40 10, 10 10" fill="none" stroke="currentColor" strokeWidth="2" />
    <line x1="0" y1="20" x2="15" y2="20" stroke="currentColor" strokeWidth="2" />
    <line x1="0" y1="40" x2="15" y2="40" stroke="currentColor" strokeWidth="2" />
    <line x1="80" y1="30" x2="100" y2="30" stroke="currentColor" strokeWidth="2" />
  </svg>
);

export const NOTSymbol = () => (
  <svg width="100" height="60" viewBox="0 0 100 60">
    <path d="M 20 10 L 60 30 L 20 50 Z" fill="none" stroke="currentColor" strokeWidth="2" />
    <circle cx="65" cy="30" r="5" fill="none" stroke="currentColor" strokeWidth="2" />
    <line x1="0" y1="30" x2="20" y2="30" stroke="currentColor" strokeWidth="2" />
    <line x1="70" y1="30" x2="100" y2="30" stroke="currentColor" strokeWidth="2" />
  </svg>
);

export const NANDSymbol = () => (
  <svg width="100" height="60" viewBox="0 0 100 60">
    <path d="M 10 10 L 50 10 C 75 10, 75 50, 50 50 L 10 50 Z" fill="none" stroke="currentColor" strokeWidth="2" />
    <circle cx="75" cy="30" r="5" fill="none" stroke="currentColor" strokeWidth="2" />
    <line x1="0" y1="20" x2="10" y2="20" stroke="currentColor" strokeWidth="2" />
    <line x1="0" y1="40" x2="10" y2="40" stroke="currentColor" strokeWidth="2" />
    <line x1="80" y1="30" x2="100" y2="30" stroke="currentColor" strokeWidth="2" />
  </svg>
);

export const NORSymbol = () => (
  <svg width="100" height="60" viewBox="0 0 100 60">
    <path d="M 10 10 C 25 10, 25 50, 10 50 C 40 50, 80 50, 80 30 C 80 10, 40 10, 10 10" fill="none" stroke="currentColor" strokeWidth="2" />
    <circle cx="85" cy="30" r="5" fill="none" stroke="currentColor" strokeWidth="2" />
    <line x1="0" y1="20" x2="15" y2="20" stroke="currentColor" strokeWidth="2" />
    <line x1="0" y1="40" x2="15" y2="40" stroke="currentColor" strokeWidth="2" />
    <line x1="90" y1="30" x2="100" y2="30" stroke="currentColor" strokeWidth="2" />
  </svg>
);

export const XORSymbol = () => (
  <svg width="100" height="60" viewBox="0 0 100 60">
    <path d="M 5 10 C 20 10, 20 50, 5 50" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M 15 10 C 30 10, 30 50, 15 50 C 45 50, 85 50, 85 30 C 85 10, 45 10, 15 10" fill="none" stroke="currentColor" strokeWidth="2" />
    <line x1="0" y1="20" x2="15" y2="20" stroke="currentColor" strokeWidth="2" />
    <line x1="0" y1="40" x2="15" y2="40" stroke="currentColor" strokeWidth="2" />
    <line x1="85" y1="30" x2="100" y2="30" stroke="currentColor" strokeWidth="2" />
  </svg>
);

export const XNORSymbol = () => (
  <svg width="100" height="60" viewBox="0 0 100 60">
    <path d="M 5 10 C 20 10, 20 50, 5 50" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M 15 10 C 30 10, 30 50, 15 50 C 45 50, 85 50, 85 30 C 85 10, 45 10, 15 10" fill="none" stroke="currentColor" strokeWidth="2" />
    <circle cx="90" cy="30" r="5" fill="none" stroke="currentColor" strokeWidth="2" />
    <line x1="0" y1="20" x2="15" y2="20" stroke="currentColor" strokeWidth="2" />
    <line x1="0" y1="40" x2="15" y2="40" stroke="currentColor" strokeWidth="2" />
    <line x1="95" y1="30" x2="100" y2="30" stroke="currentColor" strokeWidth="2" />
  </svg>
);
