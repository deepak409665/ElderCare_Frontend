import {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";

import API from "../services/api";


// ============================================================
// AUTH CONTEXT
// ============================================================

const AuthContext = createContext();


// ============================================================
// AUTH PROVIDER
// ============================================================

export function AuthProvider({ children }) {

    const [user, setUser] = useState(null);

    const [token, setToken] = useState(
        localStorage.getItem("token")
    );

    const [loading, setLoading] = useState(true);


    // ========================================================
    // LOAD CURRENT USER
    // ========================================================

    useEffect(() => {

        const loadUser = async () => {

            const savedToken =
                localStorage.getItem("token");

            if (!savedToken) {

                setLoading(false);

                return;
            }


            try {

                const response = await API.get(
                    "/auth/profile",
                    {
                        headers: {
                            Authorization:
                                `Bearer ${savedToken}`
                        }
                    }
                );


                const currentUser =
                    response.data.user;


                setUser(currentUser);

                setToken(savedToken);


                // Keep localStorage updated

                localStorage.setItem(
                    "user",
                    JSON.stringify(currentUser)
                );


            } catch {

                // Token invalid / expired

                localStorage.removeItem("token");

                localStorage.removeItem("user");

                setToken(null);

                setUser(null);


            } finally {

                setLoading(false);

            }
        };


        loadUser();

    }, []);


    // ========================================================
    // LOGIN
    // ========================================================

    const login = async (
        email,
        password
    ) => {

        const response = await API.post(
            "/auth/login",
            {
                email,
                password
            }
        );


        const data = response.data;


        // Save token

        localStorage.setItem(
            "token",
            data.token
        );


        // Save user

        if (data.user) {

            localStorage.setItem(
                "user",
                JSON.stringify(data.user)
            );

            setUser(data.user);
        }


        setToken(data.token);


        return data;
    };


    // ========================================================
    // REGISTER
    // ========================================================

    const register = async (
        name,
        email,
        password,
        role
    ) => {

        const response = await API.post(
            "/auth/register",
            {
                name,
                email,
                password,
                role
            }
        );


        const data = response.data;


        // Backend registration already
        // returns JWT

        localStorage.setItem(
            "token",
            data.token
        );


        if (data.user) {

            localStorage.setItem(
                "user",
                JSON.stringify(data.user)
            );

            setUser(data.user);
        }


        setToken(data.token);


        return data;
    };


    // ========================================================
    // LOGOUT
    // ========================================================

    const logout = () => {

        localStorage.removeItem("token");

        localStorage.removeItem("user");

        setToken(null);

        setUser(null);
    };


    // ========================================================
    // AUTH STATE
    // ========================================================

    const isAuthenticated =
        Boolean(token && user);


    // ========================================================
    // PROVIDER
    // ========================================================

    return (

        <AuthContext.Provider
            value={{
                user,
                token,
                loading,
                isAuthenticated,

                login,
                register,
                logout
            }}
        >

            {children}

        </AuthContext.Provider>
    );
}


// ============================================================
// CUSTOM HOOK
// ============================================================

// The hook is intentionally exported alongside its provider.
// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {

    return useContext(AuthContext);
}
