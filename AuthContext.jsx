import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

const MOCK_USERS = [
  { id: 1, email: 'admin@lifestream.com', password: 'admin123', role: 'admin', name: 'Dr. Sajib Rahman', bank: 'Dhaka Central Blood Bank' },
  { id: 2, email: 'donor@lifestream.com', password: 'donor123', role: 'donor', name: 'Israt Jahan Liya', bloodGroup: 'B+' },
  { id: 3, email: 'hospital@lifestream.com', password: 'hosp123', role: 'hospital', name: 'Dhaka Medical College Hospital' },
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loginError, setLoginError] = useState('');

  const login = (email, password) => {
    const found = MOCK_USERS.find(u => u.email === email && u.password === password);
    if (found) {
      setUser(found);
      setLoginError('');
      return true;
    }
    setLoginError('Invalid email or password. Try: admin@lifestream.com / admin123');
    return false;
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout, loginError }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
