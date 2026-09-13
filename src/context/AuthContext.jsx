import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const saved = localStorage.getItem('currentUser');
        if (saved) setUser(JSON.parse(saved));
    }, []);

    const register = (name, email, password) => {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const exists = users.find(u => u.email === email);
        if (exists) return { error: 'Email already registered' };
        const newUser = {
            id: Date.now(),
            name,
            email,
            password,
            role: users.length === 0 ? 'admin' : 'user',
        };
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));
        const { password: _, ...safeUser } = newUser;
        setUser(safeUser);
        localStorage.setItem('currentUser', JSON.stringify(safeUser));
        return { success: true };
    };

    const login = (email, password) => {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const found = users.find(u => u.email === email && u.password === password);
        if (!found) return { error: 'Wrong email or password' };
        const { password: _, ...safeUser } = found;
        setUser(safeUser);
        localStorage.setItem('currentUser', JSON.stringify(safeUser));
        return { success: true };
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('currentUser');
    };

    return (
        <AuthContext.Provider value={{ user, register, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}