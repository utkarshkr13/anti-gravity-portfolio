import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { GlassSlideToConfirm } from '../components/liquid-glass/glass-slide-to-confirm';
import { GlassActionButton } from '../components/liquid-glass/glass-action-button';
import { Checkbox } from '../components/liquid-glass/controls/Checkbox';
import './glass-portfolio.css';

const actions = document.getElementById('glass-hero-actions');
function PortalEntry() {
  const [unlocked, setUnlocked] = useState(false);
  return (
    <div className="portal-entry">
      {!unlocked ? (
        <GlassSlideToConfirm size="lg" hint={false} shimmer={false} onConfirm={() => setUnlocked(true)}>
          Slide to unlock
        </GlassSlideToConfirm>
      ) : (
        <GlassActionButton size="lg" onAction={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}>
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
