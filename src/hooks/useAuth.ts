import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/lib/supabase';

export interface UserProfile {
  id: string;
  auth_id: string;
  full_name: string;
  phone: string;
  email: string;
  home_location: { name: string; coords: string };
  work_location: { name: string; coords: string };
  payment_preference: 'cash' | 'mpesa' | 'card';
  ride_history: any[];
  avatar_url: string;
}

export interface AuthState {
  user: any | null;
  profile: UserProfile | null;
  loading: boolean;
  error: string | null;
}

export function useAuth() {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    profile: null,
    loading: true,
    error: null,
  });

  // Fetch user profile from our custom table
  const fetchProfile = useCallback(async (authId: string) => {
    try {
      const { data, error } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('auth_id', authId)
        .maybeSingle();

      if (error) {
        console.error('Error fetching profile:', error);
        return null;
      }
      return data as UserProfile | null;
    } catch (err) {
      console.error('Error fetching profile:', err);
      return null;
    }
  }, []);

  // Create a new profile after signup
  const createProfile = useCallback(async (authId: string, data: Partial<UserProfile>) => {
    try {
      const { data: profile, error } = await supabase
        .from('user_profiles')
        .insert({
          auth_id: authId,
          full_name: data.full_name || '',
          phone: data.phone || '',
          email: data.email || '',
          home_location: data.home_location || { name: '', coords: '' },
          work_location: data.work_location || { name: '', coords: '' },
          payment_preference: data.payment_preference || 'cash',
          ride_history: [],
        })
        .select()
        .single();

      if (error) {
        console.error('Error creating profile:', error);
        return null;
      }
      return profile as UserProfile;
    } catch (err) {
      console.error('Error creating profile:', err);
      return null;
    }
  }, []);

  // Initialize auth state
  useEffect(() => {
    let mounted = true;

    const initAuth = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.user && mounted) {
          const profile = await fetchProfile(session.user.id);
          setAuthState({
            user: session.user,
            profile,
            loading: false,
            error: null,
          });
        } else if (mounted) {
          setAuthState(prev => ({ ...prev, loading: false }));
        }
      } catch {
        if (mounted) {
          setAuthState(prev => ({ ...prev, loading: false }));
        }
      }
    };

    initAuth();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (!mounted) return;

      if (event === 'SIGNED_IN' && session?.user) {
        const profile = await fetchProfile(session.user.id);
        setAuthState({
          user: session.user,
          profile,
          loading: false,
          error: null,
        });
      } else if (event === 'SIGNED_OUT') {
        setAuthState({
          user: null,
          profile: null,
          loading: false,
          error: null,
        });
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [fetchProfile]);

  // Sign up with phone number + OTP
  const signUpWithPhone = async (phone: string) => {
    setAuthState(prev => ({ ...prev, loading: true, error: null }));
    try {
      const { data, error } = await supabase.auth.signInWithOtp({ phone });
      if (error) throw error;
      setAuthState(prev => ({ ...prev, loading: false }));
      return { success: true, data };
    } catch (err: any) {
      const msg = err?.message || 'Failed to send OTP. Please try again.';
      setAuthState(prev => ({ ...prev, loading: false, error: msg }));
      return { success: false, error: msg };
    }
  };

  // Verify phone OTP
  const verifyPhoneOtp = async (phone: string, token: string) => {
    setAuthState(prev => ({ ...prev, loading: true, error: null }));
    try {
      const { data, error } = await supabase.auth.verifyOtp({
        phone,
        token,
        type: 'sms',
      });
      if (error) throw error;

      if (data.user) {
        // Check if profile exists, if not create one
        let profile = await fetchProfile(data.user.id);
        if (!profile) {
          profile = await createProfile(data.user.id, { phone });
        }
        setAuthState({
          user: data.user,
          profile,
          loading: false,
          error: null,
        });
      }
      return { success: true };
    } catch (err: any) {
      const msg = err?.message || 'Invalid OTP. Please try again.';
      setAuthState(prev => ({ ...prev, loading: false, error: msg }));
      return { success: false, error: msg };
    }
  };

  // Sign up with email + password
  const signUpWithEmail = async (email: string, password: string, fullName: string) => {
    setAuthState(prev => ({ ...prev, loading: true, error: null }));
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { full_name: fullName } },
      });
      if (error) throw error;

      if (data.user) {
        const profile = await createProfile(data.user.id, {
          full_name: fullName,
          email,
        });
        setAuthState({
          user: data.user,
          profile,
          loading: false,
          error: null,
        });
      }
      return { success: true, needsConfirmation: !data.session };
    } catch (err: any) {
      const msg = err?.message || 'Failed to sign up. Please try again.';
      setAuthState(prev => ({ ...prev, loading: false, error: msg }));
      return { success: false, error: msg };
    }
  };

  // Sign in with email + password
  const signInWithEmail = async (email: string, password: string) => {
    setAuthState(prev => ({ ...prev, loading: true, error: null }));
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) throw error;

      if (data.user) {
        let profile = await fetchProfile(data.user.id);
        if (!profile) {
          profile = await createProfile(data.user.id, { email });
        }
        setAuthState({
          user: data.user,
          profile,
          loading: false,
          error: null,
        });
      }
      return { success: true };
    } catch (err: any) {
      const msg = err?.message || 'Invalid credentials. Please try again.';
      setAuthState(prev => ({ ...prev, loading: false, error: msg }));
      return { success: false, error: msg };
    }
  };

  // Sign out
  const signOut = async () => {
    setAuthState(prev => ({ ...prev, loading: true }));
    await supabase.auth.signOut();
    setAuthState({ user: null, profile: null, loading: false, error: null });
  };

  // Update profile
  const updateProfile = async (updates: Partial<UserProfile>) => {
    if (!authState.user) return { success: false, error: 'Not authenticated' };

    try {
      const { data, error } = await supabase
        .from('user_profiles')
        .update({
          ...updates,
          updated_at: new Date().toISOString(),
        })
        .eq('auth_id', authState.user.id)
        .select()
        .single();

      if (error) throw error;

      setAuthState(prev => ({
        ...prev,
        profile: data as UserProfile,
      }));
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err?.message || 'Failed to update profile' };
    }
  };

  // Add ride to history
  const addRideToHistory = async (ride: any) => {
    if (!authState.profile) return;

    const updatedHistory = [...(authState.profile.ride_history || []), {
      ...ride,
      timestamp: new Date().toISOString(),
    }];

    await updateProfile({ ride_history: updatedHistory } as any);
  };

  // Clear error
  const clearError = () => {
    setAuthState(prev => ({ ...prev, error: null }));
  };

  return {
    ...authState,
    signUpWithPhone,
    verifyPhoneOtp,
    signUpWithEmail,
    signInWithEmail,
    signOut,
    updateProfile,
    addRideToHistory,
    clearError,
    isAuthenticated: !!authState.user,
  };
}
