import React from 'react';
import { createRoot } from 'react-dom/client';
import { GlassButton } from '../components/liquid-glass/glass-button';
import { Checkbox } from '../components/liquid-glass/controls/Checkbox';
import './glass-portfolio.css';

const actions = document.getElementById('glass-hero-actions');
if (actions) {
  createRoot(actions).render(
    <div className="glass-actions">
      <GlassButton asChild size="xl"><a href="#about">Get to know me</a></GlassButton>
      <GlassButton asChild size="xl"><a href="#contact">Let's talk</a></GlassButton>
    </div>,
  );
}

const topic = document.getElementById('glass-contact-topic');
if (topic) {
  createRoot(topic).render(
    <Checkbox checked={false} name="hiring_opportunity" label="This is about a hiring opportunity" />,
  );
}
