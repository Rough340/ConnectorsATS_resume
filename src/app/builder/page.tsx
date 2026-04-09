'use client';

import React, { useState } from 'react';
import { WorkspaceLayout } from '@/components/layout/WorkspaceLayout';
import { useResume } from '@/context/ResumeContext';
import { TemplateGrid } from '@/features/templates/TemplateGrid';
import { SectionSelection } from '@/features/onboarding/SectionSelection';
import { SectionWizard } from '@/features/builder/SectionWizard';
import { motion, AnimatePresence } from 'framer-motion';
import { calculateATSScore } from '@/lib/ats-scoring';
import { Sparkles } from 'lucide-react';
import { BackButton } from '@/components/ui/BackButton';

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

const ResumePreview = () => {
    const { data } = useResume();
    const score = calculateATSScore(data);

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
        <div className="flex flex-col gap-8 w-full max-w-[850px]">
            {/* 🛡️ ATS Score Badge - Clay-Glass Hybrid Morphism */}
            <div className="flex items-center justify-between p-6 rounded-[2.5rem] border border-slate-900/10 bg-white/40 backdrop-blur-2xl shadow-[8px_8px_20px_rgba(180,160,140,0.1),-8px_-8px_20px_rgba(255,255,255,0.8),inset_0_-4px_10px_rgba(37,99,235,0.05),inset_0_4px_10px_rgba(255,255,255,0.4)] relative overflow-hidden group">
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

            {/* 📄 A4 High-Fidelity Paging Engine */}
            <div className="w-full relative group/preview">
                {/* Architectural Shadow Base */}
                <div className="absolute inset-0 bg-slate-900/10 blur-3xl transform scale-90 translate-y-12 -z-10 opacity-30" />
                
                <div className="w-full relative bg-white shadow-[0_4px_20px_rgba(0,0,0,0.15),0_30px_100px_rgba(0,0,0,0.1)] rounded-[2.5rem] overflow-hidden isolate z-10 transition-all duration-500">
                    <div className="w-full relative min-h-[1123px]">
                        {renderTemplate()}
                    </div>

                    {/* 📐 Precision Break Overlays (A4 Simulation) */}
                    {[1, 2, 3, 4].map(idx => (
                        <React.Fragment key={idx}>
                            <div 
                                className="absolute left-0 w-full h-8 z-50 pointer-events-none flex items-center"
                                style={{ top: `${idx * 1122 - 16}px` }}
                            >
                                {/* The physical break simulated with the workspace background color or a distinct contrast */}
                                <div className="w-full h-4 bg-[#F7F3EE] shadow-[inset_0_2px_4px_rgba(0,0,0,0.06),inset_0_-2px_4px_rgba(0,0,0,0.06)] scale-x-110" />
                                
                                {/* Aesthetic Page Number Tag */}
                                <div className="absolute left-1/2 -translate-x-1/2 bg-white px-3 py-0.5 rounded-full border border-slate-200 shadow-sm text-[8px] font-black uppercase tracking-[0.2em] text-slate-300">
                                   Page {idx + 1}
                                </div>
                            </div>
                        </React.Fragment>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default function BuilderPage() {
  const [step, setStep] = useState<'template' | 'sections' | 'form'>('template');

  const renderStep = () => {
    switch (step) {
      case 'template':
        return (
          <div className="flex flex-col gap-10 h-full">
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
        return (
          <div className="flex flex-col gap-10 h-full">
            <header className="flex flex-col gap-3">
              <div className="flex items-center gap-6 mb-2">
                <BackButton onClick={() => setStep('template')} />
                <div className="flex items-center gap-2">
                   <div className="w-10 h-1 font-black bg-indigo-600 rounded-full" />
                   <span className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-600">Step 02</span>
                </div>
              </div>
              <h1 className="text-6xl font-black tracking-tighter uppercase leading-[0.9]">Define<br />Flow.</h1>
              <p className="text-slate-400 font-bold text-lg max-w-sm tracking-tight leading-snug">Personalize your journey by selecting the sections that highlight your strengths.</p>
            </header>
            <SectionSelection onContinueAction={() => setStep('form')} />
          </div>
        );
      case 'form':
        return (
          <div className="h-full flex flex-col">
            <SectionWizard onBackToSectionsAction={() => setStep('sections')} />
          </div>
        );
    }
  };

  return (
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
  );
}
