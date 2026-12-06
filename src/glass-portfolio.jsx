import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { GlassActionButton } from '../components/liquid-glass/glass-action-button';
import { GlassButtonGroup, GlassButtonGroupItem } from '../components/liquid-glass/glass-button-group';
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
  return (
    <div className="portal-entry">
      <GlassActionButton size="lg" pendingLabel="Opening" successLabel="Welcome" onAction={() => {}} sweep={{ from: 'center', colors: ['#102536', '#28566f', '#8ac9e1', '#e8f8ff'], change: enterPortfolio }}>
        Explore the portfolio
      </GlassActionButton>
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

const musicControls = document.getElementById('glass-music-controls');
if (musicControls) {
  createRoot(musicControls).render(
    <GlassButtonGroup size="lg" aria-label="Browse albums">
      <GlassButtonGroupItem id="musicPrev" aria-label="Previous album">‹</GlassButtonGroupItem>
      <GlassButtonGroupItem id="musicNext" aria-label="Next album">›</GlassButtonGroupItem>
    </GlassButtonGroup>
  );
}
