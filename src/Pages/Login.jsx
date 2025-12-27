// src/Pages/Login.jsx
import { Link, useNavigate } from "react-router-dom";
import { FaGoogle } from "react-icons/fa";
import { auth } from "../firebaseConfig";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { useEffect } from "react";

export default function Login() {
  const googleProvider = new GoogleAuthProvider();
  const navigate = useNavigate();

  const handleGoogleLogin = async (e) => {
    e.preventDefault(); // Prevent default link behavior
    try {
      await signInWithPopup(auth, googleProvider);
      navigate('/profile'); // Navigate to profile page after successful login
    } catch (error) {
      alert(error.message);
    }
  };

  // Check if user is already logged in
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(user => {
      if (user) {
        navigate('/profile');
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  const handleEmailLogin = async (e) => {
    e.preventDefault();
    // Here you would normally implement email/password login
    // For now, we'll just navigate to profile
    navigate('/profile');
  };

  return (
    <div
      className="flex justify-center items-center min-h-screen bg-cover bg-center bg-no-repeat bg-fixed"
      style={{ 
        backgroundImage: "url('/assets/productimg1.jpeg')",
        backgroundColor: "rgba(0,0,0,0.5)",
        backgroundBlendMode: "darken"
      }}
    >
      <div className="bg-white bg-opacity-90 shadow-lg rounded-lg p-8 w-full max-w-md mx-4">
        <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>

        <form className="space-y-4" onSubmit={handleEmailLogin}>
          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-yellow-500"
            required
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-yellow-500"
            required
          />
          <button
            type="submit"
            className="w-full bg-yellow-500 text-white py-2 rounded hover:bg-gray-800 transition-colors"
          >
            Login
          </button>
        </form>

        <div className="my-4 flex items-center">
          <hr className="flex-1 border-gray-300" />
          <span className="px-2 text-gray-500 text-sm">OR</span>
          <hr className="flex-1 border-gray-300" />
        </div>

        <button
          onClick={handleGoogleLogin}
          className="w-full border border-gray-300 py-2 rounded flex items-center justify-center gap-2 hover:bg-gray-100 transition-colors"
        >
          <FaGoogle className="text-yellow-500" />
          <span>Continue with Google</span>
        </button>

        <p className="mt-4 text-center text-sm">
          Don't have an account?{" "}
          <Link to="/signup" className="text-yellow-500 font-semibold hover:underline">
            Sign up
          </Link>
        </p>

        <p className="mt-4 text-center text-sm">
          Click{" "}
          <Link to="/adminlogin" className="text-yellow-500 font-semibold hover:underline">
            here 
          </Link>
          {" "}
           to login if you are an admin/branch manager
        </p>
      </div>
    </div>
  );
}
