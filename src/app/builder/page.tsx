'use client';

import React, { useState, useRef, useEffect } from 'react';
import { WorkspaceLayout } from '@/components/layout/WorkspaceLayout';
import { useResume } from '@/context/ResumeContext';
import { TemplateGrid } from '@/features/templates/TemplateGrid';
import { SectionSelection } from '@/features/onboarding/SectionSelection';
import { RoleSelection } from '@/features/onboarding/RoleSelection';
import { SectionWizard } from '@/features/builder/SectionWizard';
import { motion, AnimatePresence } from 'framer-motion';
import { calculateATSScore } from '@/lib/ats-scoring';
import { Sparkles, Check, LayoutGrid } from 'lucide-react';
import { BackButton } from '@/components/ui/BackButton';
import { CompletionPage } from '@/features/builder/CompletionPage';
import { allSections } from '@/features/onboarding/SectionSelection';

// Import All 12 Precision Templates
import { SophieTemplate } from '@/features/templates/layouts/SophieTemplate';
import { KaidaTemplate } from '@/features/templates/layouts/KaidaTemplate';
import { RobertTemplate } from '@/features/templates/layouts/RobertTemplate';
import { OliviaTemplate } from '@/features/templates/layouts/OliviaTemplate';
import { SebastianTemplate } from '@/features/templates/layouts/SebastianTemplate';
import { MarianaTemplate } from '@/features/templates/layouts/MarianaTemplate';
import { EthanTemplate } from '@/features/templates/layouts/EthanTemplate';
import { LaurenTemplate } from '@/features/templates/layouts/LaurenTemplate';
import { MelissaTemplate } from '@/features/templates/layouts/MelissaTemplate';
import { DanielTemplate } from '@/features/templates/layouts/DanielTemplate';
import { JohnTemplate } from '@/features/templates/layouts/JohnTemplate';
import { LegacyTemplate } from '@/features/templates/layouts/LegacyTemplate';

/**
 * 📄 ResumePreview Component
 * Handles the high-fidelity web preview with physical A4 page-slicing logic.
 */
const ResumePreview = () => {
    const { data } = useResume();
    const score = calculateATSScore(data);
    const contentRef = useRef<HTMLDivElement>(null);
    const [numPages, setNumPages] = useState(1);

    useEffect(() => {
        const timer = setTimeout(() => {
            const instances = document.querySelectorAll('.resume-template-instance');
            if (!instances.length) return;

            const PAGE_HEIGHT = 1122;
            const TOP_PADDING = 48;
            const BOTTOM_MARGIN = 32;

            instances.forEach(instance => {
                const nodes = instance.querySelectorAll('.break-inside-avoid, li, p, h2, h3, h4');
                nodes.forEach(node => {
                    (node as HTMLElement).style.marginTop = '0px';
                });

                nodes.forEach(node => {
                    const el = node as HTMLElement;
                    const instanceRect = instance.getBoundingClientRect();
                    const elRect = el.getBoundingClientRect();
                    const offsetTop = elRect.top - instanceRect.top;
                    const height = elRect.height;
                    const topBoundary = Math.floor(offsetTop / PAGE_HEIGHT);
                    const bottomBoundary = Math.floor((offsetTop + height - 1 + BOTTOM_MARGIN) / PAGE_HEIGHT);
                    const localOffset = offsetTop % PAGE_HEIGHT;

                    if (bottomBoundary > topBoundary && height < PAGE_HEIGHT) {
                        const nextPageStart = (topBoundary + 1) * PAGE_HEIGHT;
                        const shift = (nextPageStart - offsetTop) + TOP_PADDING;
                        el.style.marginTop = `${shift}px`;
                    } 
                    else if (topBoundary > 0 && localOffset < TOP_PADDING) {
                        const shift = TOP_PADDING - localOffset;
                        el.style.marginTop = `${shift}px`;
                    }
                });
            });

            if (contentRef.current) {
                const totalHeight = contentRef.current.scrollHeight;
                const pages = Math.ceil(totalHeight / PAGE_HEIGHT);
                setNumPages(pages > 0 ? pages : 1);
            }
        }, 100);

        return () => clearTimeout(timer);
    }, [data]); 

    const renderTemplate = () => {
        switch (data.templateId) {
            case 'sophie': return <SophieTemplate data={data} />;
            case 'kaida': return <KaidaTemplate data={data} />;
            case 'robert': return <RobertTemplate data={data} />;
            case 'olivia': return <OliviaTemplate data={data} />;
            case 'sebastian': return <SebastianTemplate data={data} />;
            case 'mariana': return <MarianaTemplate data={data} />;
            case 'ethan': return <EthanTemplate data={data} />;
            case 'lauren': return <LaurenTemplate data={data} />;
            case 'melissa': return <MelissaTemplate data={data} />;
            case 'daniel': return <DanielTemplate data={data} />;
            case 'john': return <JohnTemplate data={data} />;
            case 'legacy': return <LegacyTemplate data={data} />;
            default: return <SophieTemplate data={data} />;
        }
    };
    
    return (
        <div className="flex flex-col gap-10 w-full max-w-[850px] relative">
            <div className="flex items-center justify-between p-6 rounded-[2.5rem] border border-slate-900/10 bg-white/40 backdrop-blur-2xl shadow-xl relative overflow-hidden group shrink-0">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-50/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                <div className="flex flex-col gap-1 relative z-10">
                    <span className="text-[9px] font-black uppercase tracking-[0.2em] text-blue-500 flex items-center gap-1.5">
                       <Sparkles className="w-3 h-3" />
                       ATS Optimization score
                    </span>
                    <h3 className="text-sm font-bold text-slate-400">Analysis: <span className="text-slate-900">{score.total > 70 ? 'Professional' : 'Incomplete'}</span></h3>
                </div>
                <div className="flex items-center gap-4 relative z-10">
                    <div className="text-3xl font-black tracking-tighter text-blue-600">{score.total}<span className="text-slate-200">/100</span></div>
                </div>
            </div>

            <div style={{ position: 'absolute', visibility: 'hidden', zIndex: -50, top: 0, left: 0, right: 0, pointerEvents: 'none' }}>
                <div ref={contentRef} className="w-full bg-white resume-template-instance">
                    {renderTemplate()}
                </div>
            </div>

            <div className="w-full flex flex-col gap-12 group/preview pb-16">
                {Array.from({ length: numPages }).map((_, idx) => (
                    <div key={idx} className="w-full relative group">
                        <div className="absolute inset-0 bg-slate-900/10 blur-3xl transform scale-90 translate-y-8 -z-10 opacity-30" />
                        <div className="w-full relative bg-white shadow-2xl rounded-[2.5rem] overflow-hidden isolate z-10 border-2 border-slate-300 h-[1122px] transition-all duration-300">
                            <div className="w-full absolute top-0 left-0 resume-template-instance" style={{ transform: `translateY(-${idx * 1122}px)` }}>
                                {renderTemplate()}
                            </div>
                        </div>
                        {numPages > 1 && idx < numPages - 1 && (
                            <div className="absolute top-[calc(100%+24px)] left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#fdfbf9] px-4 py-1.5 rounded-full border-2 border-slate-200 shadow-sm text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 z-50">
                               Page {idx + 1}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

/**
 * 🖨️ PrintResumeContent Component
 * Renders the raw template without web-preview slicing logic.
 */
const PrintResumeContent = () => {
    const { data } = useResume();
    switch (data.templateId) {
        case 'sophie': return <SophieTemplate data={data} />;
        case 'kaida': return <KaidaTemplate data={data} />;
        case 'robert': return <RobertTemplate data={data} />;
        case 'olivia': return <OliviaTemplate data={data} />;
        case 'sebastian': return <SebastianTemplate data={data} />;
        case 'mariana': return <MarianaTemplate data={data} />;
        case 'ethan': return <EthanTemplate data={data} />;
        case 'lauren': return <LaurenTemplate data={data} />;
        case 'melissa': return <MelissaTemplate data={data} />;
        case 'daniel': return <DanielTemplate data={data} />;
        case 'john': return <JohnTemplate data={data} />;
        case 'legacy': return <LegacyTemplate data={data} />;
        default: return <SophieTemplate data={data} />;
    }
};

/**
 * 🔘 SelectAllToggle Component
 * Premium circular toggle for selecting all resume sections.
 */
const SelectAllToggle = ({ isSelected, onClick }: { isSelected: boolean, onClick: () => void }) => {
    return (
        <button 
            onClick={onClick}
            className="flex flex-col items-center gap-2 group transition-all w-24"
        >
            <div className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-500 border-2 ${
                isSelected 
                    ? 'bg-emerald-500 border-emerald-400 shadow-[0_10px_30px_rgba(16,185,129,0.3)]' 
                    : 'bg-white/40 glass border-slate-200 hover:border-blue-400 hover:bg-white hover:shadow-xl'
            }`}>
                <AnimatePresence mode="wait">
                    {isSelected ? (
                        <motion.div
                            key="check"
                            initial={{ scale: 0, rotate: -45 }}
                            animate={{ scale: 1, rotate: 0 }}
                            exit={{ scale: 0, rotate: 45 }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        >
                            <Check className="w-8 h-8 text-white stroke-[4px]" />
                        </motion.div>
                    ) : (
                        <motion.div
                            key="text"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="flex items-center justify-center"
                        >
                             <LayoutGrid className="w-6 h-6 text-slate-300 group-hover:text-blue-500 transition-colors" />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
            <span className={`text-[9px] font-black uppercase tracking-widest transition-colors ${isSelected ? 'text-emerald-600' : 'text-slate-400 group-hover:text-blue-600'}`}>
                {isSelected ? 'All Selected' : 'Select All'}
            </span>
        </button>
    );
};

export default function BuilderPage() {
  const { data, updateData } = useResume();
  const [step, setStep] = useState<'template' | 'sections' | 'role' | 'form' | 'final'>('template');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const renderStep = () => {
    switch (step) {
      case 'template':
        return (
          <div className="flex flex-col gap-10 flex-1 min-h-0">
            <header className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                 <div className="w-10 h-1 font-black bg-blue-600 rounded-full" />
                 <span className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-600">Step 01</span>
              </div>
              <h1 className="text-6xl font-black tracking-tighter uppercase leading-[0.9]">Select<br />Structure.</h1>
              <p className="text-slate-400 font-bold text-lg max-w-sm tracking-tight leading-snug">Choose a high-fidelity visual framework for your professional story.</p>
            </header>
            <TemplateGrid onSelectAction={() => setStep('sections')} />
          </div>
        );
      case 'sections':
        const optionalIds = allSections.filter(s => !s.mandatory).map(s => s.id);
        const mandatoryIds = allSections.filter(s => s.mandatory).map(s => s.id);
        const coreIds = [...mandatoryIds, 'experience']; // User requested experience stays selected
        const allIds = allSections.map(s => s.id);
        
        const areAllSelected = allIds.every(id => data.selectedSections.includes(id));
        
        const handleToggleAll = () => {
            if (areAllSelected) {
                // Toggling OFF: Back to mandatory + experience
                updateData({ selectedSections: coreIds });
            } else {
                // Toggling ON: Select EVERY default section
                const newSections = [...allIds];
                // Sort sections based on the priority order defined in allSections
                newSections.sort((a, b) => 
                    allSections.findIndex(s => s.id === a) - allSections.findIndex(s => s.id === b)
                );
                updateData({ selectedSections: newSections });
            }
        };

        return (
          <div className="flex flex-col gap-10 flex-1 min-h-0">
            <header className="flex flex-col gap-3">
              <div className="flex items-center gap-6 mb-2">
                <BackButton onClick={() => setStep('template')} />
                <div className="flex items-center gap-2">
                   <div className="w-10 h-1 font-black bg-indigo-600 rounded-full" />
                   <span className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-600">Step 02</span>
                </div>
              </div>
              <div className="flex items-end justify-between gap-8">
                <div className="flex flex-col gap-3">
                    <h1 className="text-6xl font-black tracking-tighter uppercase leading-[0.9]">Define<br />Flow.</h1>
                    <p className="text-slate-400 font-bold text-lg max-w-sm tracking-tight leading-snug">Personalize your journey by selecting the sections that highlight your strengths.</p>
                </div>
                <div className="pb-2">
                    <SelectAllToggle 
                        isSelected={areAllSelected} 
                        onClick={handleToggleAll} 
                    />
                </div>
              </div>
            </header>
            <SectionSelection onContinueAction={() => setStep('role')} />
          </div>
        );
      case 'role':
        return (
          <div className="flex flex-col gap-8 flex-1 min-h-0">
            <header className="flex flex-col gap-3">
              <div className="flex items-center gap-6 mb-2">
                <BackButton onClick={() => setStep('sections')} />
                <div className="flex items-center gap-2">
                   <div className="w-10 h-1 font-black bg-emerald-600 rounded-full" />
                   <span className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-600">Step 03</span>
                </div>
              </div>
              <h1 className="text-6xl font-black tracking-tighter uppercase leading-[0.9]">Target<br />Role.</h1>
              <p className="text-slate-400 font-bold text-lg max-w-sm tracking-tight leading-snug">Select the role you&#39;re applying for. Your ATS score will be optimized for this role.</p>
            </header>
            <RoleSelection onContinueAction={() => setStep('form')} />
          </div>
        );
      case 'form':
        return (
          <div className="h-full flex flex-col">
            <SectionWizard 
              onBackToSectionsAction={() => setStep('role')} 
              onFinalizeAction={() => setStep('final')}
            />
          </div>
        );
      case 'final':
        return (
          <CompletionPage 
             preview={<ResumePreview />} 
             onBackToEdit={() => setStep('form')} 
          />
        );
    }
  };

  if (!mounted) return null;

  return (
    <div className="relative">
      {/* 🖥️ Main Web UI - Hidden during printing */}
      <div className="no-print">
        <WorkspaceLayout 
          preview={<ResumePreview />} 
          hideSidebarScroll={true}
        >
          <AnimatePresence mode="wait">
            <motion.div
               key={step}
               initial={{ opacity: 0, x: -10 }}
               animate={{ opacity: 1, x: 0 }}
               exit={{ opacity: 0, x: 10 }}
               transition={{ duration: 0.5, ease: "circOut" }}
               className="w-full h-full flex flex-col"
            >
              {renderStep()}
            </motion.div>
          </AnimatePresence>
        </WorkspaceLayout>
      </div>

      {/* 🚀 Dedicated Print Resume Root - Visible ONLY during printing, Ghost on screen */}
      <div className="print-resume-root fixed top-0 left-0 w-full opacity-0 pointer-events-none -z-50 print:opacity-100 print:pointer-events-auto print:static print:z-[9999] bg-white">
          <div className="resume-template-instance-print">
              <PrintResumeContent />
          </div>
      </div>
    </div>
  );
}
