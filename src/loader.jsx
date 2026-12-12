import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Globe, LoaderCircle, Terminal, Bot, Check, ChevronDown } from 'lucide-react';
import { Trace, TraceLine, TraceIcon, TraceTitle, TraceCollapsible, TraceCollapsibleTrigger, TraceCollapsibleContent } from '../components/ui/trace';
import './loader.css';
function Loader() {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const timers = [0, 5000, 5400, 6100].map((ms, i) => setTimeout(() => setStep(i + 1), ms));
    timers.push(setTimeout(() => window.dispatchEvent(new Event('trace:complete')), 8000));
    return () => timers.forEach(clearTimeout);
  }, []);
  return <div className="trace-intro">
    <div className="trace-header"><span className="trace-brand">U<span>.</span></span><span>PORTFOLIO / 01</span></div>
    <div className="trace-content"><div className="trace-caption">A LITTLE LOOK BEHIND THE SCENES</div><h1>Visiting utkarsh.ind.in<span className="trace-cursor">_</span></h1>
      <p className="trace-subtitle">A few things before we get started.</p>
      <Trace className="trace-list">
        <TraceLine><TraceIcon><Globe /></TraceIcon><TraceTitle>Visiting utkarsh.ind.in</TraceTitle><TraceIcon><Check /></TraceIcon></TraceLine>
        {step >= 1 && <TraceCollapsible defaultOpen><TraceCollapsibleTrigger><TraceLine status={step < 2 ? 'running' : undefined}><TraceIcon>{step < 2 ? <LoaderCircle className="trace-spin" /> : <Check />}</TraceIcon><TraceTitle>{step < 2 ? 'Thinking…' : 'Thought for 5 seconds'}</TraceTitle></TraceLine></TraceCollapsibleTrigger><TraceCollapsibleContent>Let’s make a good first impression. And maybe find coffee.</TraceCollapsibleContent></TraceCollapsible>}
        {step >= 3 && <TraceCollapsible defaultOpen><TraceCollapsibleTrigger><TraceLine><TraceIcon><Terminal /></TraceIcon><TraceTitle>Opening the terminal</TraceTitle></TraceLine></TraceCollapsibleTrigger><TraceCollapsibleContent><div className="trace-terminal"><span>$ npm run portfolio</span><br/><span className="trace-terminal-output">✓ Ready. Chai still brewing.</span></div></TraceCollapsibleContent></TraceCollapsible>}
        {step >= 4 && <TraceCollapsible defaultOpen><TraceCollapsibleTrigger><TraceLine><TraceIcon><Bot /></TraceIcon><TraceTitle>Briefing the subagents</TraceTitle></TraceLine></TraceCollapsibleTrigger><TraceCollapsibleContent><div className="trace-agent"><span className="trace-agent-dot"/> Design agent <span className="trace-agent-muted">· Making the pixels behave</span></div><div className="trace-agent"><span className="trace-agent-dot"/> Pit wall <span className="trace-agent-muted">· Strategy looks good. For now.</span></div></TraceCollapsibleContent></TraceCollapsible>}
      </Trace>
    </div><div className="trace-footer"><span>MADE WITH CURIOSITY</span><span>{step < 4 ? 'GETTING READY' : 'READY TO EXPLORE'}</span></div>
  </div>;
}
const root = document.getElementById('loader-react');
if (root) createRoot(root).render(<Loader />);
