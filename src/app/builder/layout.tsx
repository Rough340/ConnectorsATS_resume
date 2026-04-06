'use client';

import React from 'react';
import { ResumeProvider } from '@/context/ResumeContext';

export default function BuilderLayout({ children }: { children: React.ReactNode }) {
  return (
    <ResumeProvider>
      {children}
    </ResumeProvider>
  );
}
