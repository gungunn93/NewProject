
import { useState } from "react";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../FireBase/firebase";

function Login() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleGoogleLogin = async () => {
        try {
            setLoading(true);
            setError("");

            const result = await signInWithPopup(auth, googleProvider);
            const user = result.user;

            console.log("Login Successful");
            console.log("Name:", user.displayName);
            console.log("Email:", user.email);
            console.log("Photo URL:", user.photoURL);

        } catch (error) {
            console.error(error);
            setError(error.message);

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login container">
            <div className="login-card">

                <div className="login-logo">
                    <span>R</span>
                </div>

                <h1>Welcome Back</h1>

                <p className="login-subtitle">
                    Login to continue your learning journey
                </p>

                <button
                    className="google-login-btn"
                    onClick={handleGoogleLogin}
                    disabled={loading}
                >
                    <img
                        src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Google_%22G%22_Logo.svg/512px-Google_%22G%22_Logo.svg.png"
                        alt="Google Logo"
                    />

                    {loading ? "Signing in..." : "Continue with Google"}
                </button>

                {error && (
                    <p className="login-error">{error}</p>
                )}

                <div className="login-footer">
                    Secure authentication powered by Firebase
                </div>

            </div>
        </div>
    );
}

export default Login;
