'use client';

import { useContext } from 'react';
import { AppContext } from '@/context/app-provider';

export function useDigiVault() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useDigiVault must be used within an AppProvider');
  }
  return context;
}
