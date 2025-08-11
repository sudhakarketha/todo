// import React, { createContext, useContext, useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';

// interface AuthContextType {
//   isAuthenticated: boolean;
//   token: string | null;
//   login: (token: string) => void;
//   logout: () => void;
// }

// const AuthContext = createContext<AuthContextType | undefined>(undefined);

// export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
//   const [token, setToken] = useState<string | null>(() => localStorage.getItem('token'));
//   const navigate = useNavigate();

//   const login = (newToken: string) => {
//     localStorage.setItem('token', newToken);
//     setToken(newToken);
//   };

//   const logout = () => {
//     localStorage.removeItem('token');
//     setToken(null);
//     navigate('/login');
//   };

//   const isAuthenticated = !!token;

//   return (
//     <AuthContext.Provider value={{ isAuthenticated, token, login, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (!context) throw new Error('useAuth must be used within an AuthProvider');
//   return context;
// };


// import React, { createContext, useContext, useState } from 'react';
// import { useNavigate } from 'react-router-dom';

// const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [token, setToken] = useState(localStorage.getItem('jwtToken'));
//   const navigate = useNavigate();

//   const login = (token) => {
//     localStorage.setItem('jwtToken', token);
//     setToken(token);
//     navigate('/dashboard');
//   };

//   const logout = () => {
//     localStorage.removeItem('jwtToken');
//     setToken(null);
//     navigate('/login');
//   };

//   return (
//     <AuthContext.Provider value={{ token, login, logout, isAuthenticated: !!token }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => useContext(AuthContext);








// import React, { createContext, useContext, useState } from 'react';

// const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   // const [token, setToken] = useState(null);
//   const [token, setToken] = useState(() => localStorage.getItem('token') || '');

//   const login = (newToken) => {
//     setToken(newToken);
//     localStorage.setItem('token', newToken); // Optional: persist token
//   };

//   const logout = () => {
//     setToken('');
//     localStorage.removeItem('token');
//   };

//   return (
//     <AuthContext.Provider value={{ token, login, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => useContext(AuthContext);









import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [role, setRole] = useState(localStorage.getItem('role'));

  const login = (newToken, userRole) => {
    localStorage.setItem('token', newToken);
    localStorage.setItem('role', userRole);
    setToken(newToken);
    setRole(userRole);
  };

  const logout = () => {
    localStorage.clear();
    setToken(null);
    setRole(null);
  };

  const user = {
    token,
    role,
    isAdmin: role === 'ADMIN',
  };

  return (
    <AuthContext.Provider value={{ token, role, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);







// // components/auth/AuthContext.jsx

// import React, { createContext, useContext, useState } from 'react';

// const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [isAuthenticated, setIsAuthenticated] = useState(false);
//   const [role, setRole] = useState(null);

//   const login = (username, password) => {
//     // Fake login logic – replace with real auth
//     if (username === 'admin' && password === 'admin') {
//       setIsAuthenticated(true);
//       setRole('ADMIN');
//       return true;
//     } else if (username === 'user' && password === 'user') {
//       setIsAuthenticated(true);
//       setRole('USER');
//       return true;
//     }
//     return false;
//   };

//   const logout = () => {
//     setIsAuthenticated(false);
//     setRole(null);
//   };

//   return (
//     <AuthContext.Provider value={{ isAuthenticated, login, logout, role }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => useContext(AuthContext);
