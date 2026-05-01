import { useState, createContext, useContext, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchUser = async () => {
            try {
                const res = await fetch("http://localhost:3000/api/auth/me", {
                credentials: "include",
                });
                
                if (res.ok) {
                    const userdata = await res.json();
                    setUser(userdata);
                }

            } catch (err) {
                console.error("Failed to fetch user", err);
                setUser(null);
            } finally {
                setLoading(false);
            }
       }

    const login = async (data) => {
        setUser({ ...data });
    };
    
    const logout = async () => {
        setUser(null);
    };
    
    useEffect(() => {
       fetchUser();
    }, []);
    

    return (
        <AuthContext.Provider value={ { user, login, logout } }>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);