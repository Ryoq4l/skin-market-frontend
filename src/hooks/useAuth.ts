import { useState, useEffect, useCallback } from 'react';
import { getWallet } from '../services/walletService';

export interface User {
  id: string;
  steamId: string;
  role: string;
  balance: number;
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const checkAuth = useCallback(async () => {
    try {
      const authResponse = await fetch('/api/v1/auth/me', {
        credentials: 'include',
      });

      if (!authResponse.ok) {
        setUser(null);
        setLoading(false);
        return;
      }

      const authData = await authResponse.json();

      let balance = 0;
      try {
        const walletData = await getWallet();
        balance = walletData.balance;
      } catch (walletError) {
        console.warn('Wallet error:', walletError);
      }

      setUser({
        id: authData.id,
        steamId: authData.steamId,
        role: authData.role,
        balance,
      });
    } catch (err) {
      console.error('Auth check failed:', err);
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const refreshBalance = useCallback(async () => {
    if (!user) return;
    try {
      const walletData = await getWallet();
      setUser((prev) => (prev ? { ...prev, balance: walletData.balance } : null));
    } catch (err) {
      console.error('Failed to refresh balance:', err);
    }
  }, [user]);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  return { user, loading, refetch: checkAuth, refreshBalance };
}