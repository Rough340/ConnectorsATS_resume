'use client';

import React from 'react';
import { ResumeData } from '@/context/ResumeContext';

interface CustomSectionsRendererProps {
  data: ResumeData;
  renderSection: (id: string, title: string, content: React.ReactNode) => React.ReactNode;
}

/**
 * Generic component to render custom sections in resume templates.
 * Designed to be imported and called within template layouts.
 */
export const CustomSectionsRenderer = ({ data, renderSection }: CustomSectionsRendererProps) => {
  if (!data.customSections || data.customSections.length === 0) return null;

  return (
    <>
      {data.customSections.map((section) => {
        const bullets = data.customSectionData[section.id] || [];
        if (bullets.length === 0 || (bullets.length === 1 && !bullets[0])) return null;

        return renderSection(
          section.id,
          section.name,
          (
            <div className="flex flex-col gap-2 ml-4 border-l-2 border-slate-400 pl-6 border-dotted">
              {bullets.map((point, i) => (
                <p key={i} className="text-[11px] leading-[1.7] text-slate-600 font-medium whitespace-pre-wrap">
                  • {point}
                </p>
              ))}
            </div>
          )
        );
      })}
    </>
  );
};
