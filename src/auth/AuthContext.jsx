import { createContext, useContext, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';

const AuthContext = createContext(null);
const accountsKey = 'pharvex.demo.accounts';
const sessionKey = 'pharvex.demo.user';
const passwordIterations = 310_000;

function bytesToHex(bytes) {
    return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
}

function hexToBytes(value) {
    if (!/^(?:[0-9a-f]{2})+$/i.test(value)) {
        throw new Error("Stored demo account data is invalid. Clear this site's local storage and sign up again.");
    }

    return new Uint8Array(value.match(/.{2}/g).map((byte) => Number.parseInt(byte, 16)));
}

function readAccounts() {
    const storedAccounts = localStorage.getItem(accountsKey);
    if (storedAccounts === null) return [];

    let accounts;
    try {
        accounts = JSON.parse(storedAccounts);
    } catch {
        throw new Error("Stored demo account data is invalid. Clear this site's local storage and sign up again.");
    }

    const validAccounts = Array.isArray(accounts) && accounts.every((account) =>
        account &&
        typeof account.name === 'string' &&
        typeof account.email === 'string' &&
        typeof account.salt === 'string' &&
        typeof account.passwordHash === 'string'
    );

    if (!validAccounts) {
        throw new Error("Stored demo account data is invalid. Clear this site's local storage and sign up again.");
    }

    return accounts;
}

function getSecureCrypto() {
    const cryptoApi = globalThis.crypto;
    if (!cryptoApi?.subtle || !cryptoApi.getRandomValues) {
        throw new Error('Secure browser cryptography is unavailable. Use localhost or HTTPS to continue.');
    }

    return cryptoApi;
}

async function hashPassword(password, salt) {
    const cryptoApi = getSecureCrypto();
    const key = await cryptoApi.subtle.importKey(
        'raw',
        new TextEncoder().encode(password),
        'PBKDF2',
        false,
        ['deriveBits']
    );
    const hash = await cryptoApi.subtle.deriveBits(
        { name: 'PBKDF2', salt, iterations: passwordIterations, hash: 'SHA-256' },
        key,
        256
    );

    return bytesToHex(new Uint8Array(hash));
}

function getSessionUser() {
    const email = sessionStorage.getItem(sessionKey);
    return email ? { email } : null;
}

export function AuthProvider({ children }) {
    const [user, setUser] = useState(getSessionUser);

    async function signUp({ name, email, password }) {
        const normalizedEmail = email.trim().toLowerCase();
        const accounts = readAccounts();

        if (accounts.some((account) => account.email === normalizedEmail)) {
            throw new Error('An account with this email already exists. Please sign in instead.');
        }

        const salt = getSecureCrypto().getRandomValues(new Uint8Array(16));
        const account = {
            name: name.trim(),
            email: normalizedEmail,
            salt: bytesToHex(salt),
            passwordHash: await hashPassword(password, salt),
        };

        localStorage.setItem(accountsKey, JSON.stringify([...accounts, account]));
        sessionStorage.setItem(sessionKey, normalizedEmail);
        setUser({ email: normalizedEmail });
    }

    async function signIn({ email, password }) {
        const normalizedEmail = email.trim().toLowerCase();
        const account = readAccounts().find((savedAccount) => savedAccount.email === normalizedEmail);

        if (!account) {
            throw new Error('No account exists for this email. Create an account to continue.');
        }

        const passwordHash = await hashPassword(password, hexToBytes(account.salt));
        if (passwordHash !== account.passwordHash) {
            throw new Error('The password is incorrect. Please try again.');
        }

        sessionStorage.setItem(sessionKey, normalizedEmail);
        setUser({ email: normalizedEmail });
    }

    function signOut() {
        sessionStorage.removeItem(sessionKey);
        setUser(null);
    }

    return (
        <AuthContext.Provider value={{ user, signUp, signIn, signOut }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const auth = useContext(AuthContext);
    if (!auth) {
        throw new Error('useAuth must be used within an AuthProvider.');
    }
    return auth;
}

export function RequireAuth({ children }) {
    const { user } = useAuth();
    const location = useLocation();

    if (!user) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    return children;
}
