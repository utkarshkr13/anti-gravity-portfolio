import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { GlassSlideToConfirm } from '../components/liquid-glass/glass-slide-to-confirm';
import { GlassActionButton } from '../components/liquid-glass/glass-action-button';
import { Checkbox } from '../components/liquid-glass/controls/Checkbox';
import './glass-portfolio.css';

const actions = document.getElementById('glass-hero-actions');
function enterPortfolio() {
  const about = document.getElementById('about');
  const heading = about?.querySelector('h2');
  about?.scrollIntoView({ behavior: 'instant', block: 'start' });
  heading?.focus({ preventScroll: true });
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
        <GlassActionButton size="lg" pendingLabel="Opening" successLabel="Welcome" onAction={() => {}} sweep={{ from: 'center', colors: ['#102536', '#28566f', '#8ac9e1', '#e8f8ff'], change: enterPortfolio }}>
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
function ContactTopic() {
  const [checked, setChecked] = useState(false);
  useEffect(() => {
    const form = topic?.closest('form');
    const reset = () => setChecked(false);
    form?.addEventListener('reset', reset);
    return () => form?.removeEventListener('reset', reset);
  }, []);
  return <Checkbox checked={checked} onChange={setChecked} name="hiring_opportunity" label="This is about a hiring opportunity" />;
}
if (topic) {
  createRoot(topic).render(<ContactTopic />);
}
