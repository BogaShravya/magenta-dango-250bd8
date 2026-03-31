export type UserRole = 'admin' | 'inspector' | 'customer';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  phone?: string;
  avatar?: string;
}

const STORAGE_KEY = 'pdi_pro_user';

export const authService = {
  login: (email: string, password: string): User | null => {
    // Mock login - in production this would call your backend
    const mockUsers: Record<string, User> = {
      'admin@pdi.com': {
        id: '1',
        email: 'admin@pdi.com',
        name: 'Admin User',
        role: 'admin',
      },
      'inspector@pdi.com': {
        id: '2',
        email: 'inspector@pdi.com',
        name: 'John Inspector',
        role: 'inspector',
      },
      'customer@pdi.com': {
        id: '3',
        email: 'customer@pdi.com',
        name: 'Jane Customer',
        role: 'customer',
      },
    };

    const user = mockUsers[email];
    if (user && password === 'password') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      return user;
    }
    return null;
  },

  logout: () => {
    localStorage.removeItem(STORAGE_KEY);
  },

  getCurrentUser: (): User | null => {
    const userJson = localStorage.getItem(STORAGE_KEY);
    if (userJson) {
      try {
        return JSON.parse(userJson);
      } catch {
        return null;
      }
    }
    return null;
  },

  isAuthenticated: (): boolean => {
    return !!authService.getCurrentUser();
  },
};
