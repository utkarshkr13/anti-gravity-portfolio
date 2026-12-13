import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BorderBeam } from 'border-beam';
import Heatwave from '../components/heatwave/Heatwave';
import { GlassActionButton } from '../components/liquid-glass/glass-action-button';
import './glass-portfolio.css';

const actions = document.getElementById('glass-hero-actions');
const heatwaveRoot = document.getElementById('heatwave-background');
if (heatwaveRoot) createRoot(heatwaveRoot).render(<Heatwave colors={['#4a3a9c', '#8eb2ea', '#6e8c3c', '#d6f2ef', '#f2d48c']} source="bottom" spacing={1} spread={1} heat={1} speed={1} mouseInteraction clickWave />);
function enterPortfolio() {
  window.openPortfolioGate?.();
  const about = document.getElementById('about');
  const heading = about?.querySelector('h2');
  about?.scrollIntoView({ behavior: 'instant', block: 'start' });
  heading?.focus({ preventScroll: true });
}
function PortalEntry() {
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(preference.matches);
    preference.addEventListener('change', update);
    return () => preference.removeEventListener('change', update);
  }, []);
  return (
    <div className="portal-entry">
      <BorderBeam size="sm" colorVariant="ocean" strength={0.7} active={!reducedMotion} theme={document.documentElement.dataset.theme}>
      <GlassActionButton size="lg" pendingLabel="Opening" successLabel="Welcome" onAction={() => {}} sweep={{ from: 'center', colors: ['#102536', '#28566f', '#8ac9e1', '#e8f8ff'], change: enterPortfolio }}>
        Explore the portfolio
      </GlassActionButton>
      </BorderBeam>
    </div>
  );
}
if (actions) {
  createRoot(actions).render(<PortalEntry />);
}

async function initializePortfolioControls() {
  const controls = await import('./portfolio-controls.jsx');
  controls.initializePortfolioControls();
}
window.addEventListener('portfolio:enter', initializePortfolioControls, { once: true });
if (!document.documentElement.classList.contains('entry-locked')) initializePortfolioControls();
