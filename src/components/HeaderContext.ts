import { createContext, type ReactNode } from 'react';

export interface HeaderContextType {
  showDashboardFilters: boolean;
  setShowDashboardFilters: (show: boolean) => void;
  dashboardContent: ReactNode | null;
  setDashboardContent: (content: ReactNode | null) => void;
}

export const HeaderContext = createContext<HeaderContextType | undefined>(undefined);
