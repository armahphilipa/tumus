import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth, db } from "../firebaseConfig";
import { signOut } from "firebase/auth";
import { doc, getDoc, setDoc, collection, query, where, getDocs } from "firebase/firestore";

// Simple icon components (replace with your actual icons if needed)
const UserIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
</svg>;

const PhoneIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
</svg>;

export default function ProfilePage() {
  const [formData, setFormData] = useState({
    branch: "",
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    region: "",
    dressSize: ""
  });
  const [orders, setOrders] = useState([]);
  const [activeTab, setActiveTab] = useState("personal");
  const [loading, setLoading] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [selectedBranch, setSelectedBranch] = useState(null);
  const navigate = useNavigate();

  // Sample branch data
  const branches = [
    {
      id: 1,
      name: "Beach Road Branch",
      manager: "Kwame Mensah",
      contact: "0244 123 456",
      address: "123 High Street, Accra"
    },
    {
      id: 2,
      name: "Effiakuma Branch",
      manager: "Ama Serwaa",
      contact: "020 987 6543",
      address: "456 Prempeh Road, Kumasi"
    },
    {
      id: 3,
      name: "Takoradi Branch",
      manager: "Kofi Annan",
      contact: "026 555 1234",
      address: "789 Harbour Road, Takoradi"
    },
    {
      id: 4,
      name: "Kojokrom Branch",
      manager: "Fatima Abubakar",
      contact: "027 888 4567",
      address: "321 Bolgatanga Road, Tamale"
    },
    {
      id: 4,
      name: "Kwesimintsim Branch",
      manager: "Fatima Abubakar",
      contact: "027 888 4567",
      address: "321 Bolgatanga Road, Tamale"
    },
    {
      id: 4,
      name: "Tanokrom Branch",
      manager: "Fatima Abubakar",
      contact: "027 888 4567",
      address: "321 Bolgatanga Road, Tamale"
    }
  ];

  // Load user data and orders
  useEffect(() => {
    const fetchData = async () => {
      const user = auth.currentUser;
      if (!user) return;

      setLoading(true);
      
      try {
        // Load profile data
        const userDoc = await getDoc(doc(db, "users", user.uid));
        if (userDoc.exists()) {
          setFormData(userDoc.data());
          setSelectedBranch(userDoc.data().branch);
        }

        // Load order history
        const ordersQuery = query(
          collection(db, "orders"),
          where("userId", "==", user.uid)
        );
        const querySnapshot = await getDocs(ordersQuery);
        setOrders(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      } catch (error) {
        console.error("Error loading data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const user = auth.currentUser;
    if (!user) return;

    try {
      setLoading(true);
      await setDoc(doc(db, "users", user.uid), formData, { merge: true });
      alert("Profile updated successfully!");
      setEditMode(false);
    } catch (error) {
      console.error("Error saving profile:", error);
      alert("Error saving profile. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleBranchSelect = (branchId) => {
    setSelectedBranch(branchId);
    setFormData(prev => ({ ...prev, branch: branchId }));
  };

  const handleSaveBranch = async () => {
    const user = auth.currentUser;
    if (!user) return;

    try {
      setLoading(true);
      await setDoc(doc(db, "users", user.uid), { branch: selectedBranch }, { merge: true });
      alert("Branch selection saved successfully!");
    } catch (error) {
      console.error("Error saving branch:", error);
      alert("Error saving branch selection. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/");
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case "personal":
        return (
          <div className="md:col-span-2">
            <form onSubmit={handleSubmit}>
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Personal Information</h3>
                {!editMode && (
                  <button
                    type="button"
                    onClick={() => setEditMode(true)}
                    className="text-yellow-600 hover:underline"
                  >
                    Edit Profile
                  </button>
                )}
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Full Name</label>
                  <input
                    name="fullName"
                    value={formData.fullName || ""}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg p-3 bg-gray-50 focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500"
                    required
                    disabled={!editMode}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Email</label>
                  <input
                    name="email"
                    type="email"
                    value={formData.email || ""}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg p-3 bg-gray-50 focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500"
                    required
                    disabled={!editMode}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Phone Number</label>
                  <input
                    name="phone"
                    type="tel"
                    value={formData.phone || ""}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg p-3 bg-gray-50 focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500"
                    required
                    disabled={!editMode}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Address</label>
                  <input
                    name="address"
                    value={formData.address || ""}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg p-3 bg-gray-50 focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500"
                    required
                    disabled={!editMode}
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">City</label>
                    <input
                      name="city"
                      value={formData.city || ""}
                      onChange={handleChange}
                      className="w-full border border-gray-300 rounded-lg p-3 bg-gray-50 focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500"
                      required
                      disabled={!editMode}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Region</label>
                    <input
                      name="region"
                      value={formData.region || ""}
                      onChange={handleChange}
                      className="w-full border border-gray-300 rounded-lg p-3 bg-gray-50 focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500"
                      required
                      disabled={!editMode}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Dress Size</label>
                  <select
                    name="dressSize"
                    value={formData.dressSize || ""}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg p-3 bg-gray-50 focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500"
                    required
                    disabled={!editMode}
                  >
                    <option value="">Select Size</option>
                    <option value="S">Small (S)</option>
                    <option value="M">Medium (M)</option>
                    <option value="L">Large (L)</option>
                    <option value="XL">Extra Large (XL)</option>
                    <option value="XXL">2XL (XXL)</option>
                  </select>
                </div>

                {editMode && (
                  <div className="flex justify-end space-x-4 mt-6">
                    <button
                      type="button"
                      onClick={() => setEditMode(false)}
                      className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 disabled:opacity-50"
                      disabled={loading}
                    >
                      {loading ? "Saving..." : "Save Changes"}
                    </button>
                  </div>
                )}
              </div>
            </form>
          </div>
        );
      case "orders":
        return (
          <div className="md:col-span-3">
            <h3 className="text-lg font-semibold mb-4">Order History</h3>
            {loading ? (
              <p>Loading orders...</p>
            ) : orders.length === 0 ? (
              <p>No orders found</p>
            ) : (
              <div className="space-y-4">
                {orders.map(order => (
                  <div key={order.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-medium">Order #{order.id.substring(0, 8)}</p>
                        <p className="text-sm text-gray-500">
                          {order.createdAt?.toDate?.().toLocaleDateString() || "Unknown date"}
                        </p>
                      </div>
                      <span className={`px-2 py-1 rounded text-xs ${
                        order.status === "completed" 
                          ? "bg-green-100 text-green-800" 
                          : "bg-yellow-100 text-yellow-800"
                      }`}>
                        {order.status || "Processing"}
                      </span>
                    </div>
                    <div className="mt-3">
                      <p className="font-medium">GHS {order.total?.toFixed(2) || "0.00"}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      case "payments":
        return (
          <div className="md:col-span-3">
            <h3 className="text-lg font-semibold mb-4">Select Your Branch</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {branches.map((branch) => (
                <div
                  key={branch.id}
                  onClick={() => handleBranchSelect(branch.id)}
                  className={`border rounded-lg p-4 cursor-pointer transition-all ${
                    selectedBranch === branch.id
                      ? "border-yellow-500 bg-yellow-50 shadow-md"
                      : "border-gray-300 hover:border-yellow-400 hover:shadow-sm"
                  }`}
                >
                  <h4 className="font-medium text-gray-800">{branch.name}</h4>
                  <div className="mt-2 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <UserIcon />
                      <span>Manager: {branch.manager}</span>
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <PhoneIcon />
                      <span>Contact: {branch.contact}</span>
                    </div>
                    <div className="mt-2 text-xs text-gray-500">
                      {branch.address}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 border-t pt-6 flex justify-between items-center">
              <div>
                {selectedBranch && (
                  <p className="text-sm">
                    Selected: <span className="font-medium">
                      {branches.find(b => b.id === selectedBranch)?.name}
                    </span>
                  </p>
                )}
              </div>
              <div className="flex gap-3">
                <button
                  onClick={handleSaveBranch}
                  disabled={!selectedBranch || loading}
                  className="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 disabled:opacity-50"
                >
                  {loading ? "Saving..." : "Save Branch"}
                </button>
                <button 
                  onClick={() => navigate("/checkout")}
                  className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800"
                >
                  Proceed to Checkout
                </button>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <h1 className="text-2xl font-bold">My Profile</h1>
          <div className="flex flex-wrap gap-3">
            <button 
              onClick={() => navigate("/")}
              className="px-4 py-2 border border-yellow-600 text-yellow-600 rounded-lg hover:bg-yellow-50 transition-colors"
            >
              Back
            </button>
            <button 
              onClick={handleLogout}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="border-b border-gray-200">
            <nav className="flex -mb-px">
              <button 
                onClick={() => setActiveTab("personal")}
                className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
                  activeTab === "personal" 
                    ? "border-yellow-500 text-yellow-600" 
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                Personal Information
              </button>
              <button 
                onClick={() => setActiveTab("payments")}
                className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
                  activeTab === "payments" 
                    ? "border-yellow-500 text-yellow-600" 
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                Select Branch
              </button>
              <button 
                onClick={() => setActiveTab("orders")}
                className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
                  activeTab === "orders" 
                    ? "border-yellow-500 text-yellow-600" 
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                Order History
              </button>
            </nav>
          </div>

          <div className="p-6 grid md:grid-cols-3 gap-8">
            {renderTabContent()}
            
            {activeTab === "personal" && (
              <div className="space-y-6">
                <div className="border border-gray-200 rounded-lg p-4">
                  <h3 className="font-medium mb-3">Account Details</h3>
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
                      <span className="text-2xl">👤</span>
                    </div>
                    <div>
                      <p className="font-medium">{formData.fullName || "Your Name"}</p>
                      <p className="text-sm text-gray-500">{formData.email || "email@example.com"}</p>
                    </div>
                  </div>
                  <div className="space-y-2 text-sm">
                    <p><span className="text-gray-500">Phone:</span> {formData.phone || "Not provided"}</p>
                    <p><span className="text-gray-500">Address:</span> {formData.address || "Not provided"}</p>
                    <p><span className="text-gray-500">Dress Size:</span> {formData.dressSize || "Not selected"}</p>
                    {formData.branch && (
                      <p>
                        <span className="text-gray-500">Preferred Branch:</span>{" "}
                        {branches.find(b => b.id === formData.branch)?.name || "Not selected"}
                      </p>
                    )}
                  </div>
                </div>

                <div className="border border-gray-200 rounded-lg p-4">
                  <h3 className="font-medium mb-3">Quick Links</h3>
                  <ul className="space-y-2">
                    <li>
                      <button 
                        onClick={() => setActiveTab("orders")}
                        className="text-yellow-600 hover:underline"
                      >
                        View Order History
                      </button>
                    </li>
                    <li>
                      <button
                        onClick={() => navigate("/checkout")}
                        className="text-yellow-600 hover:underline"
                      >
                        Order Ankos Dress
                      </button>
                    </li>
                    <li>
                      <button className="text-red-600 hover:underline">
                        Delete Account
                      </button>
                    </li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}