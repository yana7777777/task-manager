import { createContext, useContext, useState } from 'react';

const AuthContext = createContext();
const encoder = new TextEncoder();

async function hashPassword(password, salt) {
    const key = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits']);
    const bits = await crypto.subtle.deriveBits({
        name: 'PBKDF2', hash: 'SHA-256', salt: new Uint8Array(salt), iterations: 600000,
    }, key, 256);
    return Array.from(new Uint8Array(bits), byte => byte.toString(16).padStart(2, '0')).join('');
}

async function passwordRecord(password) {
    const salt = Array.from(crypto.getRandomValues(new Uint8Array(16)));
    return { salt, passwordHash: await hashPassword(password, salt) };
}

function publicUser({ id, name, email, role }) {
    return { id, name, email, role };
}

async function withUsers(action) {
    const run = async () => {
        const saved = JSON.parse(localStorage.getItem('users') ?? '[]');
        const users = await Promise.all(saved.map(async account => {
            if (typeof account.password !== 'string') return account;
            return { ...publicUser(account), ...await passwordRecord(account.password) };
        }));
        if (saved.some(account => typeof account.password === 'string')) {
            localStorage.setItem('users', JSON.stringify(users));
        }
        localStorage.removeItem('currentUser');
        return action(users);
    };
    try {
        return await (navigator.locks ? navigator.locks.request('task-manager-users', run) : run());
    } catch {
        return { error: 'Не удалось открыть локальные данные аккаунта. Повторите попытку.' };
    }
}

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);

    const register = (name, email, password) => withUsers(async users => {
        const exists = users.find(u => u.email === email);
        if (exists) return { error: 'Этот email уже зарегистрирован' };
        const newUser = {
            id: crypto.randomUUID(),
            name,
            email,
            ...await passwordRecord(password),
            role: users.length === 0 ? 'admin' : 'user',
        };
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));
        setUser(publicUser(newUser));
        return { success: true };
    });

    const login = (email, password) => withUsers(async users => {
        const found = users.find(u => u.email === email);
        if (!found || found.passwordHash !== await hashPassword(password, found.salt)) {
            return { error: 'Неверный email или пароль' };
        }
        setUser(publicUser(found));
        return { success: true };
    });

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
