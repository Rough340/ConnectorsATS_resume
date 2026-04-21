'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useResume } from '@/context/ResumeContext';
import { CheckCircle2 } from 'lucide-react';

interface Template {
  id: string;
  name: string;
  category: string;
  type: 'olivia' | 'sebastian' | 'mariana' | 'ethan' | 'lauren' | 'melissa' | 'daniel' | 'john' | 'legacy' | 'sophie' | 'kaida' | 'robert';
}

const templates: Template[] = [
  { id: 'sophie', name: 'Corporate Sophie', category: 'Modern', type: 'sophie' },
  { id: 'kaida', name: 'Healthcare Kaida', category: 'Modern', type: 'kaida' },
  { id: 'robert', name: 'Creative Robert', category: 'Artistic', type: 'robert' },
  { id: 'legacy', name: 'Diamond Legacy', category: 'Executive', type: 'legacy' },
  { id: 'olivia', name: 'Modern Olivia', category: 'Modern', type: 'olivia' },
  { id: 'sebastian', name: 'Minimal Sebastian', category: 'Minimal', type: 'sebastian' },
  { id: 'mariana', name: 'Impact Mariana', category: 'Professional', type: 'mariana' },
  { id: 'ethan', name: 'Executive Ethan', category: 'Executive', type: 'ethan' },
  { id: 'lauren', name: 'Artistic Lauren', category: 'Creative', type: 'lauren' },
  { id: 'melissa', name: 'Premium Melissa', category: 'Professional', type: 'melissa' },
  { id: 'daniel', name: 'Creative Daniel', category: 'Artist', type: 'daniel' },
  { id: 'john', name: 'Techno John', category: 'Developer', type: 'john' },
];

export const TemplateGrid = ({ onSelectAction }: { onSelectAction: () => void }) => {
  const { data, updateData } = useResume();

  const handleSelect = (id: string) => {
    updateData({ templateId: id });
  };

  return (
    <div className="flex flex-col flex-1 min-h-0 bg-transparent max-w-4xl mx-auto overflow-hidden">
      {/* 📜 Scrollable Template Grid Container - flex-1 expands to fill space */}
      <div 
        className="flex-1 overflow-y-auto pr-4 custom-scrollbar-grid pb-20"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
          {templates.map((template, idx) => (
            <motion.div
              key={template.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              onClick={() => handleSelect(template.id)}
              className={`group relative cursor-pointer clay p-3 md:p-4 bg-white dark:bg-slate-800 transition-all duration-500 border-2 flex flex-row md:flex-col gap-4 md:gap-0 ${
                data.templateId === template.id 
                  ? 'border-blue-500 shadow-xl scale-[1.01] md:scale-[1.02]' 
                  : 'border-slate-300 hover:border-blue-300'
              }`}
            >
               <div className="w-24 h-24 md:w-full md:h-auto md:aspect-[3/4] shrink-0 bg-slate-100 dark:bg-slate-900 rounded-xl md:rounded-2xl overflow-hidden shadow-inner flex flex-col relative border border-slate-300">
                 <TemplateMini type={template.type} />
                
                 {data.templateId === template.id && (
                  <div className="absolute top-3 right-3 text-blue-600 bg-white rounded-full shadow-md z-30">
                     <CheckCircle2 className="w-6 h-6 shadow-sm" />
                  </div>
                )}

                 {/* Selection Overlay */}
                 <div className={`absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10 ${
                    data.templateId === template.id ? 'opacity-10' : ''
                 }`} />
              </div>
              
              <div className="mt-0 md:mt-5 flex flex-col gap-1.5 md:gap-1 px-1 justify-center">
                <h3 className="font-black text-xs uppercase tracking-wider text-slate-800">{template.name}</h3>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{template.category} Premium</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 🧊 Fixed Bottom Action Section (mt-auto ensures it anchors at bottom of h-full parent) */}
      <div className="mt-auto pt-8 flex flex-col items-center justify-center border-t border-slate-300 bg-[#F7F3EE] backdrop-blur-sm -mx-6 px-6 pb-6">
        <button 
          onClick={onSelectAction}
          disabled={!data.templateId}
          className="w-full max-w-sm h-16 bg-slate-950 text-white rounded-[2rem] font-black uppercase tracking-[0.2em] text-[10px] shadow-2xl hover:scale-[1.03] transition-all active:scale-95 disabled:opacity-30 flex items-center justify-center gap-4"
        >
          Use Template
          <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center">
             <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
          </div>
        </button>
      </div>

      <style jsx global>{`
        .custom-scrollbar-grid::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar-grid::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar-grid::-webkit-scrollbar-thumb {
          background: rgba(0, 0, 0, 0.05);
          border-radius: 10px;
        }
      `}</style>
    </div>
  );
};

function TemplateMini({ type }: { type: Template['type'] }) {
    switch (type) {
        case 'sophie':
            return (
                <div className="flex flex-col h-full bg-white relative overflow-hidden">
                    <div className="h-10 w-full flex flex-col items-center justify-center border-b border-slate-300 gap-1 pt-2">
                        <div className="h-2 w-16 bg-slate-900 rounded-full" />
                        <div className="h-1 w-20 bg-slate-300 rounded-full" />
                    </div>
                    <div className="flex flex-1">
                        <div className="w-1/3 bg-white p-2 border-r border-slate-300 flex flex-col gap-3">
                             <div className="h-1 w-full bg-slate-300 rounded-full" />
                             <div className="h-1 w-full bg-slate-200 rounded-full" />
                             <div className="h-1.5 w-full bg-slate-900 rounded-full mt-2" />
                        </div>
                        <div className="flex-1 p-3 flex flex-col gap-4 relative">
                             <div className="absolute left-1.5 top-0 bottom-0 w-[0.5px] bg-slate-300" />
                             <div className="flex flex-col gap-1.5 relative">
                                <div className="absolute -left-[1.85rem] top-1 w-1.5 h-1.5 rounded-full bg-slate-900" />
                                <div className="h-1.5 w-full bg-slate-300 rounded-full" />
                                <div className="h-1 w-3/4 bg-slate-200 rounded-full" />
                             </div>
                             <div className="flex flex-col gap-1.5 relative">
                                <div className="absolute -left-[1.85rem] top-1 w-1.5 h-1.5 rounded-full bg-slate-900" />
                                <div className="h-1 w-full bg-slate-200 rounded-full" />
                             </div>
                        </div>
                    </div>
                </div>
            );
        case 'kaida':
            return (
                <div className="flex flex-col h-full bg-white p-3 gap-3">
                    <div className="flex flex-col gap-2">
                         <div className="h-3 w-20 bg-slate-900 rounded-full" />
                         <div className="h-2 w-24 bg-[#ff7979] opacity-40 rounded-full" />
                    </div>
                    <div className="flex gap-2 justify-between">
                         {[1, 2, 3].map(i => (
                            <div key={i} className="w-4 h-4 rounded-full bg-slate-200 border border-slate-400 shrink-0" />
                         ))}
                    </div>
                    <div className="grid grid-cols-[1.5fr_1fr] flex-1 gap-4 mt-2">
                        <div className="flex flex-col gap-4">
                             <div className="h-1 w-full bg-slate-900 rounded-full" />
                             <div className="flex flex-col gap-1.5">
                                <div className="h-1.5 w-12 bg-slate-200 rounded-full" />
                                <div className="h-1 w-full bg-slate-200 rounded-full" />
                             </div>
                        </div>
                        <div className="flex flex-col gap-4">
                             <div className="h-1 w-full bg-slate-900 rounded-full" />
                             <div className="h-1 w-full bg-[#ff7979]/10 rounded-full" />
                        </div>
                    </div>
                </div>
            );
        case 'robert':
            return (
                <div className="flex flex-col h-full bg-white relative overflow-hidden p-3 gap-4">
                    <div className="absolute top-0 right-0 w-16 h-16 bg-[#e6fcf5] rounded-full -translate-y-1/2 translate-x-1/2 opacity-60" />
                    <div className="flex justify-between items-start relative z-10">
                         <div className="h-4 w-24 bg-slate-900 rounded-full" />
                         <div className="h-2 w-10 bg-slate-300 rounded-full" />
                    </div>
                    <div className="h-1 w-full bg-slate-300 rounded-full relative z-10" />
                    <div className="flex flex-col gap-6 relative z-10 pt-2">
                         <div className="flex flex-col gap-2 pl-3 relative">
                            <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-blue-800 rounded-full" />
                            <div className="h-1.5 w-16 bg-slate-200 rounded-full" />
                            <div className="h-1 w-full bg-slate-200 rounded-full" />
                         </div>
                         <div className="flex flex-col gap-2 pl-3 relative">
                            <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-blue-800 rounded-full" />
                            <div className="h-1.5 w-12 bg-slate-200 rounded-full" />
                            <div className="h-1 w-full bg-slate-200 rounded-full" />
                         </div>
                    </div>
                </div>
            );
        case 'olivia':
            return (
                <div className="flex flex-col h-full bg-white">
                    <div className="h-10 w-full flex items-center justify-center border-b border-slate-300 relative overflow-hidden">
                        <div className="absolute inset-0 flex items-center justify-center opacity-5 text-[40px] font-serif italic">O</div>
                        <div className="h-1.5 w-12 bg-slate-300 rounded-full" />
                    </div>
                    <div className="flex flex-1">
                        <div className="w-1/3 border-r border-slate-300 flex flex-col gap-2 p-2">
                            <div className="h-1.5 w-full bg-slate-300 rounded-full" />
                            <div className="h-1 w-3/4 bg-slate-200 rounded-full" />
                        </div>
                        <div className="flex-1 flex flex-col gap-2 p-2 pt-4">
                             <div className="h-2 w-full bg-slate-300 rounded-full" />
                             <div className="h-1.5 w-11/12 bg-slate-200 rounded-full" />
                        </div>
                    </div>
                </div>
            );
        case 'sebastian':
            return (
                <div className="flex flex-col h-full bg-white p-4 gap-4 items-center">
                    <div className="flex flex-col items-center gap-1">
                        <div className="h-3 w-20 bg-slate-200 rounded-full" />
                        <div className="h-1.5 w-12 bg-slate-300 rounded-full" />
                    </div>
                    <div className="flex gap-4 w-full justify-center">
                         <div className="h-1 w-6 bg-slate-200 rounded-full" />
                         <div className="h-1 w-6 bg-slate-200 rounded-full" />
                    </div>
                    <div className="flex flex-col gap-2 w-full pt-4">
                        <div className="h-1.5 w-12 bg-slate-200 rounded-full" />
                        <div className="h-1.5 w-full bg-slate-300 rounded-full" />
                    </div>
                </div>
            );
        case 'mariana':
            return (
                <div className="flex h-full bg-white">
                    <div className="w-1/3 bg-slate-800 flex flex-col items-center p-3 gap-6">
                        <div className="w-12 h-12 rounded-full border border-white/20 bg-slate-700" />
                        <div className="h-1 w-full bg-white/20 rounded-full" />
                    </div>
                    <div className="flex-1 p-4 flex flex-col gap-4">
                        <div className="h-3 w-24 bg-slate-200 rounded-full" />
                        <div className="h-1.5 w-full bg-slate-200 rounded-full border-l-2 border-slate-400 pl-2" />
                    </div>
                </div>
            );
        case 'ethan':
            return (
                <div className="flex flex-col h-full bg-white">
                    <div className="h-12 w-full bg-slate-100 border-b-4 border-slate-800 p-3 flex flex-col gap-1">
                        <div className="h-3 w-20 bg-slate-300 rounded-full" />
                        <div className="h-1.5 w-32 bg-blue-200 rounded-full" />
                    </div>
                    <div className="flex flex-1">
                        <div className="flex-1 p-3 flex flex-col gap-3">
                             <div className="h-1.5 w-full bg-slate-200 rounded-full" />
                             <div className="h-1.5 w-5/6 bg-slate-200 rounded-full" />
                        </div>
                         <div className="w-1/3 bg-slate-100 p-2 flex flex-col gap-4">
                             <div className="h-1 w-full bg-slate-300 rounded-full" />
                             <div className="h-1 w-full bg-slate-300 rounded-full" />
                        </div>
                    </div>
                </div>
            );
        case 'lauren':
            return (
                <div className="flex flex-col h-full bg-white">
                    <div className="h-10 w-full bg-[#1f4e5f] flex items-center justify-center">
                        <div className="h-2 w-16 bg-white/20 rounded-full" />
                    </div>
                    <div className="flex-1 relative p-4 flex gap-6">
                        <div className="absolute left-[40%] top-0 bottom-0 w-[0.5px] bg-slate-300" />
                        <div className="w-1/3 pt-8 flex flex-col gap-2 items-end">
                             <div className="h-1 w-full bg-slate-300 rounded-full" />
                        </div>
                        <div className="flex-1 flex flex-col gap-2 pt-8 relative">
                             <div className="absolute -left-[1.85rem] top-9 w-2 h-2 rounded-full bg-[#1f4e5f]" />
                             <div className="h-1.5 w-12 bg-slate-300 rounded-full" />
                             <div className="h-1 w-full bg-slate-200 rounded-full" />
                        </div>
                    </div>
                </div>
            );
        case 'melissa':
            return (
                <div className="flex flex-col h-full bg-white relative overflow-hidden">
                    <div className="h-10 w-full relative">
                        <div className="absolute top-0 right-0 w-full h-4 bg-[#a88e8e]" style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 50%)' }} />
                        <div className="absolute top-2 right-0 w-[80%] h-6 bg-[#5c1e1e]" style={{ clipPath: 'polygon(5% 0%, 100% 0%, 100% 100%, 0% 100%)' }} />
                    </div>
                    <div className="flex flex-1 -mt-2">
                        <div className="w-1/3 bg-white p-2 pt-10 border-r border-slate-300 flex flex-col gap-2">
                             <div className="h-1 w-full bg-slate-300 rounded-full" />
                             <div className="h-2 w-full bg-slate-200 rounded-full" />
                        </div>
                        <div className="flex-1 bg-[#f9f7f6] relative p-3">
                             <div className="absolute top-0 left-[-15px] z-20 w-8 h-8 rounded-full border-2 border-white bg-slate-300 shadow-sm" />
                             <div className="flex flex-col items-end gap-1 mb-4 pr-1">
                                <div className="h-2 w-12 bg-white/20 rounded-full" />
                                <div className="h-1 w-10 bg-white/10 rounded-full" />
                             </div>
                             <div className="flex flex-col gap-3">
                                <div className="h-1 w-full bg-slate-200 rounded-full" />
                                <div className="h-1.5 w-12 bg-[#5c1e1e]/10 rounded-full" />
                             </div>
                        </div>
                    </div>
                </div>
            );
        case 'daniel':
            return (
                <div className="flex flex-col h-full bg-white relative overflow-hidden p-4">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-slate-200 opacity-40 shrink-0" style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 50%)' }} />
                    <div className="grid grid-cols-[1.5fr_1fr] flex-1 relative z-10">
                        <div className="flex flex-col gap-4 pr-4">
                            <div className="flex flex-col gap-1">
                                <div className="h-4 w-20 bg-[#1e3a8a] rounded-full" />
                                <div className="h-2 w-12 bg-[#3b82f6] rounded-full opacity-60" />
                            </div>
                            <div className="h-1.5 w-full bg-slate-200 rounded-full" />
                            <div className="h-2 w-12 bg-slate-300 rounded-full" />
                            <div className="flex flex-col gap-2 border-slate-300 border-l pl-2">
                                <div className="h-1 w-full bg-slate-200 rounded-full" />
                                <div className="h-1 w-2/3 bg-slate-200 rounded-full" />
                            </div>
                        </div>
                        <div className="pl-4 flex flex-col gap-6 border-l border-slate-300">
                             <div className="w-16 h-16 bg-slate-300 shrink-0" style={{ clipPath: 'polygon(50% 0%, 90% 20%, 100% 60%, 75% 100%, 25% 100%, 0% 60%, 10% 20%)' }} />
                             <div className="flex flex-col gap-2">
                                <div className="h-2 w-10 bg-[#1e3a8a]/20 rounded-full" />
                                <div className="h-1 w-full bg-slate-300 rounded-full" />
                             </div>
                        </div>
                    </div>
                </div>
            );
        case 'john':
            return (
                <div className="flex flex-col h-full bg-white overflow-hidden relative">
                    <div className="h-8 w-full border-b border-slate-300 p-2 flex gap-2 items-center">
                        <div className="h-4 w-10 bg-slate-800 rounded-sm" />
                        <div className="h-4 w-10 border border-[#84cc16] rounded-sm" />
                    </div>
                    <div className="flex flex-1 relative">
                        <div className="flex-1 p-3 flex flex-col gap-4">
                             <div className="h-2 w-12 bg-[#84cc16]/20 rounded-full" />
                             <div className="flex gap-1.5 opacity-40">
                                <div className="h-3 w-10 bg-[#84cc16] rounded-full" />
                             </div>
                             <div className="h-1.5 w-full bg-slate-200 rounded-full" />
                             <div className="h-2 w-12 bg-[#84cc16]/20 rounded-full" />
                             <div className="border-l border-slate-400 pl-2 flex flex-col gap-1.5 items-start">
                                <div className="w-1.5 h-1.5 rounded-full bg-[#84cc16]" />
                                <div className="h-1 w-full bg-slate-200 rounded-full" />
                             </div>
                        </div>
                        {/* Wavy Sidebar in Mini */}
                        <div className="w-1/3 bg-[#1c222d] relative flex flex-col items-center pt-4">
                             <div className="absolute top-0 left-0 bottom-0 w-2 bg-[#84cc16] -ml-1 h-full opacity-50" style={{ clipPath: 'polygon(100% 0%, 100% 100%, 0% 100%, 40% 80%, 0% 60%, 40% 40%, 0% 20%, 40% 0%)' }} />
                             <div className="w-10 h-10 rounded-full border-2 border-[#84cc16] bg-slate-800 shrink-0" />
                             <div className="flex flex-col gap-3 p-2 w-full">
                                <div className="h-1 w-full bg-white/10 rounded-full" />
                                <div className="h-1 w-full bg-white/10 rounded-full" />
                             </div>
                        </div>
                    </div>
                </div>
            );
        case 'legacy':
            return (
                <div className="flex flex-col h-full bg-white p-3 border border-slate-300">
                    <div className="flex flex-col gap-0.5 mb-2 relative overflow-hidden">
                        <div className="h-3 w-16 bg-slate-900 rounded-sm" />
                        <div className="h-1 w-full bg-blue-400 opacity-50 rounded-sm" />
                    </div>
                    <div className="grid grid-cols-[1.5fr_1fr] flex-1 gap-4 mt-2">
                        <div className="flex flex-col gap-4">
                             <div className="h-0.5 w-full bg-slate-900" />
                             <div className="flex flex-col gap-1 px-1">
                                <div className="h-1 w-full bg-slate-200" />
                                <div className="h-1 w-full bg-slate-200" />
                             </div>
                             <div className="h-0.5 w-full bg-slate-900" />
                        </div>
                        <div className="flex flex-col gap-4">
                             <div className="h-0.5 w-full bg-slate-900" />
                             <div className="flex flex-col gap-1 px-1">
                                <div className="h-1 w-full bg-slate-300" />
                             </div>
                             <div className="h-0.5 w-full bg-slate-900" />
                        </div>
                    </div>
                </div>
            );
        default:
            return <div className="h-full bg-slate-950 flex items-center justify-center text-slate-700 font-bold uppercase tracking-widest text-[9px]">PLACEHOLDER</div>;
    }
}
