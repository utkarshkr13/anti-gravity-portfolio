import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import SlideToConfirm from '../components/kokonutui/slide-to-confirm';
import { GlassActionButton } from '../components/liquid-glass/glass-action-button';
import { GlassAccordion, GlassAccordionList, GlassAccordionItem, GlassAccordionTrigger, GlassAccordionContent } from '../components/liquid-glass/glass-accordion';
import { GlassInput } from '../components/liquid-glass/glass-input';
import { GlassButton } from '../components/liquid-glass/glass-button';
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

document.querySelectorAll('[data-glass-controls]').forEach((controls) => {
  const name = controls.closest('[data-carousel]')?.getAttribute('aria-label') || 'music';
  createRoot(controls).render(
    <>
      <GlassButton material="tinted" size="md" className="music-glass-button" data-action="previous" aria-label={`Previous item in ${name}`}>‹</GlassButton>
      <GlassButton material="tinted" size="md" className="music-glass-button" data-action="next" aria-label={`Next item in ${name}`}>›</GlassButton>
      <GlassButton material="tinted" size="md" className="music-glass-button music-pause-button" data-action="toggle" aria-label={`Pause ${name} rotation`}>Pause</GlassButton>
    </>
  );
});

const navRoot = document.getElementById('primaryNav');
if (navRoot) {
  const links = [['#about', 'About'], ['#current-work', 'AI work'], ['#experience', 'Work history'], ['#contact', 'Contact']];
  createRoot(navRoot).render(links.map(([href, label]) => (
    <GlassButton key={href} asChild size="sm" material="tinted" className="glass-nav-link"><a href={href} className="nav-link">{label}</a></GlassButton>
  )));
}
for (const field of [
  { root: 'glass-contact-name', id: 'contactName', name: 'name', type: 'text', autoComplete: 'name', label: 'name' },
  { root: 'glass-contact-email', id: 'contactEmail', name: 'email', type: 'email', autoComplete: 'email', label: 'email' },
]) {
  const root = document.getElementById(field.root);
  if (root) createRoot(root).render(<GlassInput id={field.id} name={field.name} type={field.type} autoComplete={field.autoComplete} required clearLabel={`Clear ${field.label}`} material="tinted" className="glass-form-input" inputClassName="glass-form-native" />);
}
const submitRoot = document.getElementById('glass-contact-submit');
if (submitRoot) createRoot(submitRoot).render(<SlideToConfirm className="contact-slide" label="Slide to send message" confirmingLabel="Sending" doneLabel="Message sent" onConfirm={() => window.submitPortfolioContact()} />);
const credentialRoot = document.getElementById('glass-credential');
if (credentialRoot) createRoot(credentialRoot).render(<GlassButton asChild material="tinted" size="sm" className="glass-credential"><a href="https://learn.microsoft.com/en-us/users/utkarshkumarrajput-4148/credentials/certification/azure-administrator?tab=credentials-tab">View Microsoft credential ↗</a></GlassButton>);

const themeRoot = document.getElementById('glass-theme');
if (themeRoot) createRoot(themeRoot).render(<GlassButton id="themeToggle" material="tinted" className="theme-toggle glass-theme-control" aria-label="Toggle dark/light mode"><span className="glass-theme-icon" aria-hidden="true"><span className="glass-theme-sun">☀</span><span className="glass-theme-moon">☾</span></span></GlassButton>);
const topRoot = document.getElementById('glass-scroll-top');
if (topRoot) {
  createRoot(topRoot).render(<GlassButton id="scrollTopBtn" material="tinted" className="scroll-top-btn glass-top-control" aria-label="Scroll to Top">↑</GlassButton>);
  requestAnimationFrame(() => window.dispatchEvent(new Event('glass-controls-ready')));
}

const menuRoot = document.getElementById('glass-menu-toggle');
if (menuRoot) createRoot(menuRoot).render(<GlassButton id="navMenuToggle" material="tinted" size="md" className="nav-menu-toggle glass-menu-control" aria-controls="primaryNav" aria-expanded="false" aria-label="Open navigation menu">Menu</GlassButton>);
const notes = [
  { id: 'glass-site-notes', title: 'Site notes', text: 'This portfolio uses a restrained editorial design, with subtle motion that respects your device preferences.' },
];
for (const note of notes) {
  const root = document.getElementById(note.id);
  if (root) createRoot(root).render(<GlassAccordion className="glass-note"><GlassAccordionList><GlassAccordionItem value={note.id}><GlassAccordionTrigger>{note.title}</GlassAccordionTrigger><GlassAccordionContent><p>{note.text}</p></GlassAccordionContent></GlassAccordionItem></GlassAccordionList></GlassAccordion>);
}

for (const item of [
  { id: 'glass-contact-link-email', href: 'mailto:hello@utkarsh.ind.in', label: 'Email', value: 'hello@utkarsh.ind.in' },
  { id: 'glass-contact-link-linkedin', href: 'https://www.linkedin.com/in/utkarsh-kumar-rajput-76b673232/', label: 'LinkedIn', value: 'Utkarsh Kumar Rajput', external: true },
]) {
  const root = document.getElementById(item.id);
  if (root) createRoot(root).render(<GlassButton asChild material="tinted" size="lg" className="glass-contact-card"><a href={item.href} className="contact-link" target={item.external ? '_blank' : undefined} rel={item.external ? 'noopener noreferrer' : undefined}><span className="contact-link-label">{item.label}</span><strong className="contact-link-value">{item.value}</strong></a></GlassButton>);
}
