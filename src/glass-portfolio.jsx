import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BorderBeam } from 'border-beam';
import Heatwave from '../components/heatwave/Heatwave';
import SlideToConfirm from '../components/kokonutui/slide-to-confirm';
import { DownloadButton } from '../components/motion/download-button';
import { GlassActionButton } from '../components/liquid-glass/glass-action-button';
import { GlassInput } from '../components/liquid-glass/glass-input';
import { GlassButton } from '../components/liquid-glass/glass-button';
import { Checkbox } from '../components/liquid-glass/controls/Checkbox';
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
      <BorderBeam size="sm" colorVariant="ocean" strength={0.7} active={!reducedMotion} theme="dark">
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

function initializePortfolioControls() {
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
if (themeRoot) createRoot(themeRoot).render(<GlassButton id="themeToggle" material="tinted" className="theme-toggle glass-theme-control" aria-label="Toggle dark/light mode"><span className="glass-theme-icon" aria-hidden="true"><span className="glass-theme-sun"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="3.8"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg></span><span className="glass-theme-moon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20.4 14.4A8.6 8.6 0 0 1 9.6 3.6 8.6 8.6 0 1 0 20.4 14.4Z"/></svg></span></span></GlassButton>);
const topRoot = document.getElementById('glass-scroll-top');
if (topRoot) {
  createRoot(topRoot).render(<GlassButton id="scrollTopBtn" material="tinted" className="scroll-top-btn glass-top-control" aria-label="Scroll to Top">↑</GlassButton>);
  requestAnimationFrame(() => window.dispatchEvent(new Event('glass-controls-ready')));
}

const menuRoot = document.getElementById('glass-menu-toggle');
if (menuRoot) createRoot(menuRoot).render(<GlassButton id="navMenuToggle" material="tinted" size="md" className="nav-menu-toggle glass-menu-control" aria-controls="primaryNav" aria-expanded="false" aria-label="Open navigation menu">Menu</GlassButton>);
for (const item of [
  { id: 'glass-contact-link-email', href: 'mailto:hello@utkarsh.ind.in', label: 'Email', value: 'hello@utkarsh.ind.in' },
  { id: 'glass-contact-link-linkedin', href: 'https://www.linkedin.com/in/utkarsh-kumar-rajput-76b673232/', label: 'LinkedIn', value: 'Utkarsh Kumar Rajput', external: true },
]) {
  const root = document.getElementById(item.id);
  if (root) createRoot(root).render(<GlassButton asChild material="tinted" size="lg" className="glass-contact-card"><a href={item.href} className="contact-link" target={item.external ? '_blank' : undefined} rel={item.external ? 'noopener noreferrer' : undefined}><span className="contact-link-label">{item.label}</span><strong className="contact-link-value">{item.value}</strong></a></GlassButton>);
}

// The file is served from the same origin so the progress indicator reflects actual bytes.
const resumeRoot = document.getElementById('resume-download');
if (resumeRoot) {
  const feedback = document.querySelector('.resume-download-feedback');
  async function downloadResume(report) {
    if (feedback) feedback.textContent = '';
    try {
      const response = await fetch('assets/Utkarsh_Rajput-cv.pdf');
      if (!response.ok) throw new Error('Unable to download résumé');
      const total = Number(response.headers.get('content-length'));
      const chunks = [];
      if (response.body) {
        const reader = response.body.getReader();
        let loaded = 0;
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          chunks.push(value);
          loaded += value.byteLength;
          if (Number.isFinite(total) && total > 0) report(Math.min(loaded / total, 1));
        }
      } else {
        chunks.push(await response.arrayBuffer());
      }
      const blob = new Blob(chunks, { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'Utkarsh_Rajput-cv.pdf';
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      report(1);
    } catch (error) {
      if (feedback) feedback.textContent = 'Could not download the résumé. Please try again.';
      throw error;
    }
  }
  createRoot(resumeRoot).render(<DownloadButton onDownload={downloadResume} labels={{ download: 'Download résumé' }} className="resume-download-button" />);
}

}
window.addEventListener('portfolio:enter', initializePortfolioControls, { once: true });
if (!document.documentElement.classList.contains('entry-locked')) initializePortfolioControls();
