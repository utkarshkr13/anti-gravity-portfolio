import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { GlassSlideToConfirm } from '../components/liquid-glass/glass-slide-to-confirm';
import { GlassActionButton } from '../components/liquid-glass/glass-action-button';
import { Checkbox } from '../components/liquid-glass/controls/Checkbox';
import './glass-portfolio.css';

const actions = document.getElementById('glass-hero-actions');
function enterPortfolio() {
  const about = document.getElementById('about');
  const heading = about?.querySelector('h2');
  const reveal = () => {
    about?.scrollIntoView({ behavior: 'instant', block: 'start' });
    heading?.focus({ preventScroll: true });
  };
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    reveal();
    return;
  }
  document.body.classList.add('portal-transition-active');
  return new Promise((resolve) => {
    window.setTimeout(reveal, 700);
    window.setTimeout(() => {
      document.body.classList.remove('portal-transition-active');
      resolve();
    }, 1600);
  });
}
function PortalEntry() {
  const [unlocked, setUnlocked] = useState(false);
  return (
    <div className="portal-entry">
      {!unlocked ? (
        <GlassSlideToConfirm size="lg" hint={false} shimmer={false} onConfirm={() => setUnlocked(true)}>
          Slide to unlock
        </GlassSlideToConfirm>
      ) : (
        <GlassActionButton size="lg" pendingLabel="Opening" successLabel="Welcome" onAction={enterPortfolio}>
          Enter the portfolio
        </GlassActionButton>
      )}
      <a className="portal-skip" href="#about">Skip intro</a>
    </div>
  );
}
if (actions) {
  createRoot(actions).render(<PortalEntry />);
}

const topic = document.getElementById('glass-contact-topic');
if (topic) {
  createRoot(topic).render(
    <Checkbox checked={false} name="hiring_opportunity" label="This is about a hiring opportunity" />,
  );
}
