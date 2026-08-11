import {
    createContext,
    useContext,
    useState,
} from "react";


// ==========================================
// Auth Context
// ==========================================

const AuthContext = createContext({ accessToken: "", user: null, isAuthenticated: false, setAuthValue: () => {}, clearAuth: () => {}, });


// ==========================================
// Initial Auth State
// ==========================================

const getInitialAuth = () => {

    const accessToken =
        sessionStorage.getItem("accessToken") || "";

    return {
        accessToken,
        user: null,
        isAuthenticated: Boolean(accessToken),
    };
};


// ==========================================
// Auth Provider
// ==========================================

export const AuthProvider = ({ children }) => {

    const [auth, setAuth] = useState(
        getInitialAuth
    );


    // ==========================================
    // Custom Auth Setter
    // ==========================================

    const setAuthValue = (values = {}) => {

        setAuth((previous) => {

            const updatedAuth = {
                ...previous,
                ...values,
            };


            // ----------------------------------
            // Access Token
            // ----------------------------------

            if (
                Object.prototype.hasOwnProperty.call(
                    values,
                    "accessToken"
                )
            ) {

                if (values.accessToken) {

                    sessionStorage.setItem(
                        "accessToken",
                        values.accessToken
                    );

                } else {

                    sessionStorage.removeItem(
                        "accessToken"
                    );

                }

            }


            // ----------------------------------
            // Authentication Status
            // ----------------------------------

            updatedAuth.isAuthenticated =
                Boolean(
                    updatedAuth.accessToken
                );


            return updatedAuth;
        });
    };


    // ==========================================
    // Clear Authentication
    // ==========================================

    const clearAuth = () => {

        sessionStorage.removeItem(
            "accessToken"
        );

        setAuth({
            accessToken: "",
            user: null,
            isAuthenticated: false,
        });
    };


    // ==========================================
    // Context Value
    // ==========================================

    const value = {
        ...auth,
        setAuthValue,
        clearAuth,
    };


    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};


// ==========================================
// Custom Hook
// ==========================================

export const useAuth = () => {

    const context = useContext(
        AuthContext
    );


    if (!context) {

        throw new Error(
            "useAuth must be used inside AuthProvider"
        );

    }


    return context;
};
