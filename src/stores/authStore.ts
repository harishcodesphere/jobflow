import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import api from '../services/api';

export interface User {
    id: string; // Changed to string for flexibility
    name: string;
    email: string;
    avatar?: string;
    provider?: 'email' | 'google' | 'linkedin';
}

interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    error: string | null;
    token: string | null;

    // Actions
    login: (email: string, password: string) => Promise<boolean>;
    signup: (name: string, email: string, password: string) => Promise<boolean>;
    loginWithGoogle: () => Promise<boolean>;
    loginWithLinkedIn: () => Promise<boolean>;
    logout: () => void;
    clearError: () => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set, get) => ({
            user: null,
            isAuthenticated: false,
            isLoading: false,
            error: null,
            token: null,

            login: async (email: string, password: string): Promise<boolean> => {
                set({ isLoading: true, error: null });
                try {
                    const formData = new FormData();
                    formData.append('username', email);
                    formData.append('password', password);

                    const response = await api.post('/auth/login/access-token', formData, {
                        headers: {
                            'Content-Type': 'multipart/form-data',
                        },
                    });

                    const { access_token } = response.data;
                    localStorage.setItem('token', access_token);

                    // For now, we don't have a Get Me endpoint implemented with full auth, 
                    // so we'll mock the user info from what we have or just call a dummy /me.
                    // Let's assume /me will be ready or mock it.
                    const user: User = {
                        id: 'current',
                        name: email.split('@')[0],
                        email: email,
                        provider: 'email',
                    };

                    set({ user, token: access_token, isAuthenticated: true, isLoading: false });
                    return true;
                } catch (err: any) {
                    const message = err.response?.data?.detail || 'Invalid email or password';
                    set({ error: message, isLoading: false });
                    return false;
                }
            },

            signup: async (name: string, email: string, password: string): Promise<boolean> => {
                set({ isLoading: true, error: null });
                try {
                    await api.post('/auth/signup', {
                        email,
                        password,
                        full_name: name,
                    });

                    // Call the local login action using get()
                    return await get().login(email, password);
                } catch (err: any) {
                    const message = err.response?.data?.detail || 'Signup failed';
                    set({ error: message, isLoading: false });
                    return false;
                }
            },

            loginWithGoogle: async () => {
                // Keep mock for now since OAuth is complex
                set({ isLoading: true, error: null });
                await new Promise(resolve => setTimeout(resolve, 1000));
                const user: User = {
                    id: 'google_mock',
                    name: 'Google User',
                    email: 'user@gmail.com',
                    provider: 'google',
                };
                set({ user, isAuthenticated: true, isLoading: false });
                return true;
            },

            loginWithLinkedIn: async () => {
                set({ isLoading: true, error: null });
                await new Promise(resolve => setTimeout(resolve, 1000));
                const user: User = {
                    id: 'linkedin_mock',
                    name: 'LinkedIn User',
                    email: 'user@linkedin.com',
                    provider: 'linkedin',
                };
                set({ user, isAuthenticated: true, isLoading: false });
                return true;
            },

            logout: () => {
                localStorage.removeItem('token');
                set({ user: null, isAuthenticated: false, error: null, token: null });
            },

            clearError: () => {
                set({ error: null });
            },
        }),
        {
            name: 'jobco-auth',
            partialize: (state: AuthState) => ({
                user: state.user,
                isAuthenticated: state.isAuthenticated,
                token: state.token
            }),
        }
    )
);
