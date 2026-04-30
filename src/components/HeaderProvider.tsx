import { useState, type ReactNode } from 'react';
import { HeaderContext } from './HeaderContext';

export function HeaderProvider({ children }: { children: ReactNode }) {
  const [showDashboardFilters, setShowDashboardFilters] = useState(false);
  const [dashboardContent, setDashboardContent] = useState<ReactNode | null>(null);

  return (
    <HeaderContext.Provider
      value={{
        showDashboardFilters,
        setShowDashboardFilters,
        dashboardContent,
        setDashboardContent,
      }}
    >
      {children}
    </HeaderContext.Provider>
  );
}
