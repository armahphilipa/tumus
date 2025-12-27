import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { auth } from "../firebaseConfig";
import { signInWithEmailAndPassword, signInWithPhoneNumber, RecaptchaVerifier } from "firebase/auth";

export default function Login() {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isBranchManager, setIsBranchManager] = useState(false);
  const [selectedBranch, setSelectedBranch] = useState("");
  const navigate = useNavigate();

  // List of available branches
  const branches = [
    "Effiakuma",
    "Takoradi",
    "Sekondi",
    "Beach Road",
    "Kwesimintsim"
  ];

  const handlePhoneLogin = async (e) => {
    e.preventDefault();
    if (!validateRoleSelection()) return;
    setLoading(true);
    
    try {
      const recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
        'size': 'invisible',
        'callback': () => {}
      });

      const confirmationResult = await signInWithPhoneNumber(auth, phone, recaptchaVerifier);
      const code = window.prompt("Enter the verification code sent to your phone");
      if (code) {
        await confirmationResult.confirm(code);
        handleNavigation();
      }
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleEmailLogin = async (e) => {
    e.preventDefault();
    if (!validateRoleSelection()) return;
    setLoading(true);
    
    try {
      await signInWithEmailAndPassword(auth, phone + "@example.com", password);
      handleNavigation();
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleNavigation = () => {
    if (isAdmin) {
      navigate("/dashboard");
    } else if (isBranchManager) {
      if (!selectedBranch) {
        alert("Please select a branch");
        return;
      }
      navigate(`/branchorders/${selectedBranch.toLowerCase()}`);
    }
  };

  const validateRoleSelection = () => {
    if (!isAdmin && !isBranchManager) {
      alert("Please select a role (Admin or Branch Manager)");
      return false;
    }
    if (isBranchManager && !selectedBranch) {
      alert("Please select a branch");
      return false;
    }
    return true;
  };

  const handleAdminCheckboxChange = (e) => {
    const checked = e.target.checked;
    setIsAdmin(checked);
    if (checked) setIsBranchManager(false);
  };

  const handleBranchManagerCheckboxChange = (e) => {
    const checked = e.target.checked;
    setIsBranchManager(checked);
    if (checked) setIsAdmin(false);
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

        {/* Role Selection */}
        <div className="mb-4 space-y-3">
          <div className="flex items-center">
            <input
              type="checkbox"
              id="admin-checkbox"
              checked={isAdmin}
              onChange={handleAdminCheckboxChange}
              className="h-4 w-4 text-yellow-600 focus:ring-yellow-500 border-gray-300 rounded"
            />
            <label htmlFor="admin-checkbox" className="ml-2 block text-sm text-gray-700">
              Admin
            </label>
          </div>
          <div className="flex items-center">
            <input
              type="checkbox"
              id="branch-manager-checkbox"
              checked={isBranchManager}
              onChange={handleBranchManagerCheckboxChange}
              className="h-4 w-4 text-yellow-600 focus:ring-yellow-500 border-gray-300 rounded"
            />
            <label htmlFor="branch-manager-checkbox" className="ml-2 block text-sm text-gray-700">
              Branch Manager
            </label>
          </div>
        </div>

        {/* Branch Selection (only shown for Branch Manager) */}
        {isBranchManager && (
          <div className="mb-4">
            <label htmlFor="branch-select" className="block text-sm font-medium text-gray-700 mb-1">
              Select Branch
            </label>
            <select
              id="branch-select"
              value={selectedBranch}
              onChange={(e) => setSelectedBranch(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-yellow-500"
              required
            >
              <option value="">-- Select Branch --</option>
              {branches.map(branch => (
                <option key={branch} value={branch}>{branch}</option>
              ))}
            </select>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleEmailLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Phone Number (as username)</label>
            <input
              type="text"
              placeholder="Your phone number"
              className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-yellow-500"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              placeholder="Password"
              className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-yellow-500"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-yellow-500 text-white py-2 rounded hover:bg-yellow-600 transition-colors disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login with Password"}
          </button>
        </form>

        {/* reCAPTCHA container (invisible) */}
        <div id="recaptcha-container"></div>

        <div className="mt-4 text-center text-sm">
          <Link to="/forgot-password" className="text-yellow-600 hover:text-yellow-700">
            Forgot password?
          </Link>
        </div>
      </div>
    </div>
  );
}