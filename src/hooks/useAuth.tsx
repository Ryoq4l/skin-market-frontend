import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import { getCurrentUser } from '../api/auth';
import { getWallet } from '../api/wallet';

export interface User {
  id: string;
  steamId: string;
  role: string;
  balance: number;
}

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  refetch: () => Promise<void>;
  refreshBalance: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const checkAuth = useCallback(async () => {
    try {
      const authData = await getCurrentUser();
      if (!authData) {
        setUser(null);
        return;
      }

      let balance = 0;
      try {
        const walletData = await getWallet();
        balance = walletData.totalBalance;
      } catch {
      }

      setUser({
        id: authData.id,
        steamId: authData.steamId,
        role: authData.role,
        balance,
      });
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const refreshBalance = useCallback(async () => {
    try {
      const walletData = await getWallet();
      setUser((prev) => (prev ? { ...prev, balance: walletData.totalBalance } : prev));
    } catch {
    }
  }, []);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  return (
    <AuthContext.Provider value={{ user, loading, refetch: checkAuth, refreshBalance }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
}
