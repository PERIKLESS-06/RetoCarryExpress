import { create } from 'zustand';

// Ejemplo de store global para usuario autenticado y preferencias
export const useAppStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  loading: false,
  error: null,
  theme: 'light',

  setTheme: (theme) => set({ theme }),

  // Login simulado
  login: async ({ email, password }) => {
    set({ loading: true, error: null });
    // Aquí podrías validar contra un backend o AsyncStorage
    if (!email || !password) {
      set({ loading: false, error: 'Correo y contraseña requeridos' });
      return false;
    }
    // Simulación de login exitoso
    set({ user: { email }, isAuthenticated: true, loading: false, error: null });
    return true;
  },

  // Registro simulado
  register: async ({ email, password }) => {
    set({ loading: true, error: null });
    if (!email || !password) {
      set({ loading: false, error: 'Correo y contraseña requeridos' });
      return false;
    }
    // Simulación de registro exitoso
    set({ user: { email }, isAuthenticated: true, loading: false, error: null });
    return true;
  },

  // Logout
  logout: () => set({ user: null, isAuthenticated: false }),

  // Set user manual
  setUser: (user) => set({ user, isAuthenticated: !!user }),
}));
