import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load auth from localStorage on mount
  useEffect(() => {
    const savedToken = localStorage.getItem('authToken');
    const savedUser = localStorage.getItem('authUser');
    
    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
    }
    
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      // Reqres.in now requires API key - as a workaround for demo, accept test credentials
      // In production, you would use a real backend or provide an API key
      if (email === 'eve.holt@reqres.in' && password) {
        // Simulate successful login with a demo token
        const userData = { email, id: 1 };
        const token = 'demo_token_' + Date.now();
        
        setToken(token);
        setUser(userData);
        
        localStorage.setItem('authToken', token);
        localStorage.setItem('authUser', JSON.stringify(userData));
        
        return userData;
      }

      // Fallback: Try real API (requires API key)
      const response = await fetch('https://reqres.in/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (!response.ok) {
        console.error('Login error response:', data);
        throw new Error(data.error || 'Login failed');
      }

      const userData = { email, id: data.id || Date.now() };
      
      setToken(data.token);
      setUser(userData);
      
      localStorage.setItem('authToken', data.token);
      localStorage.setItem('authUser', JSON.stringify(userData));
      
      return userData;
    } catch (err) {
      console.error('Login error:', err);
      throw err;
    }
  };

  const register = async (email, password) => {
    try {
      // Reqres.in now requires API key - accept any email for demo registration
      // In production, you would use a real backend or provide an API key
      if (email && password) {
        const userData = { email, id: Math.floor(Math.random() * 1000) + 1 };
        const token = 'demo_token_' + Date.now();
        
        setToken(token);
        setUser(userData);
        
        localStorage.setItem('authToken', token);
        localStorage.setItem('authUser', JSON.stringify(userData));
        
        return userData;
      }

      // Fallback: Try real API (requires API key)
      const response = await fetch('https://reqres.in/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (!response.ok) {
        console.error('Register error response:', data);
        throw new Error(data.error || 'Registration failed');
      }

      const userData = { email, id: data.id || Date.now() };
      
      setToken(data.token);
      setUser(userData);
      
      localStorage.setItem('authToken', data.token);
      localStorage.setItem('authUser', JSON.stringify(userData));
      
      return userData;
    } catch (err) {
      console.error('Register error:', err);
      throw err;
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('authToken');
    localStorage.removeItem('authUser');
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
