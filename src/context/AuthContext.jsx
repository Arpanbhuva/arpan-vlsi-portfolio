import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

const AuthContext = createContext(null);
const LOCAL_ADMIN_KEY = 'arpan_vlsi_local_admin_session';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const supabaseReady = isSupabaseConfigured();

  async function verifyAdminAccess(currentUser) {
    if (!currentUser) {
      setIsAdmin(false);
      return false;
    }
    if (!supabaseReady) {
      setIsAdmin(true);
      return true;
    }

    const { data, error } = await supabase
      .from('admin_users')
      .select('user_id')
      .eq('user_id', currentUser.id)
      .maybeSingle();

    const authorized = !error && Boolean(data);
    setIsAdmin(authorized);
    return authorized;
  }

  useEffect(() => {
    let mounted = true;

    async function initAuth() {
      if (!supabaseReady) {
        const raw = localStorage.getItem(LOCAL_ADMIN_KEY);
        if (raw && mounted) {
          try {
            const parsed = JSON.parse(raw);
            setUser(parsed);
            setIsAdmin(true);
          } catch {
            localStorage.removeItem(LOCAL_ADMIN_KEY);
          }
        }
        if (mounted) setLoading(false);
        return;
      }

      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (mounted) {
        const currentUser = session?.user ?? null;
        setUser(currentUser);
        await verifyAdminAccess(currentUser);
        setLoading(false);
      }
    }

    initAuth();

    if (!supabaseReady) return undefined;

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (_event, session) => {
      const currentUser = session?.user ?? null;
      setUser(currentUser);
      await verifyAdminAccess(currentUser);
      setLoading(false);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [supabaseReady]);

  async function login(email, password) {
    if (!supabaseReady) {
      if (!email || !password || password.length < 6) {
        throw new Error('Enter a valid email and password (minimum 6 characters).');
      }
      const demoUser = { id: 'local-admin', email };
      localStorage.setItem(LOCAL_ADMIN_KEY, JSON.stringify(demoUser));
      setUser(demoUser);
      setIsAdmin(true);
      return demoUser;
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error) throw error;

    const authorized = await verifyAdminAccess(data.user);
    if (!authorized) {
      await supabase.auth.signOut();
      setUser(null);
      throw new Error(
        'This account is authenticated but not registered in public.admin_users. Add your user_id to admin_users in Supabase.'
      );
    }

    return data.user;
  }

  async function logout() {
    if (!supabaseReady) {
      localStorage.removeItem(LOCAL_ADMIN_KEY);
      setUser(null);
      setIsAdmin(false);
      return;
    }
    await supabase.auth.signOut();
    setUser(null);
    setIsAdmin(false);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAdmin,
        loading,
        supabaseReady,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
