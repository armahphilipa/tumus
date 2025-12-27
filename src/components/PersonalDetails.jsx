import React, { useEffect } from "react";
import { auth, db } from "../firebaseConfig.jsx"; // Adjust path as needed
import { doc, setDoc, getDoc } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";

export default function PersonalDetails({ formData, setFormData, onNext }) {
  const handleChange = (e) =>
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));

  // Load user data when component mounts or auth changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        // User is signed in, load their data
        const userDoc = await getDoc(doc(db, "users", user.uid));
        if (userDoc.exists()) {
          setFormData(userDoc.data());
        }
      }
    });
    return () => unsubscribe();
  }, [setFormData]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const user = auth.currentUser;
    
    if (!user) {
      alert("Please sign in to save your details");
      return;
    }

    try {
      // Save to Firestore in the users collection with the user's UID as document ID
      await setDoc(doc(db, "users", user.uid), {
        ...formData,
        lastUpdated: new Date().toISOString()
      }, { merge: true }); // Merge with existing document if it exists
      
      alert("Details saved successfully!");
      if (onNext) onNext();
    } catch (error) {
      console.error("Error saving details:", error);
      alert("Error saving details. Please try again.");
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-6">
      <form onSubmit={handleSubmit}>
        <div className="bg-white rounded-lg shadow p-6 grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            <h3 className="text-lg font-semibold mb-4 text-gray-700">Personal Details</h3>

            <div className="space-y-3">
              <select
                name="branch"
                value={formData.branch}
                onChange={handleChange}
                className="w-full border border-gray-400 rounded p-3 bg-gray-50"
                required
              >
                <option value="">Select Branch</option>
                <option>Main Branch</option>
                <option>Kwesimintsim</option>
                <option>Effiakuma</option>
                <option>Kojokrom</option>
                <option>Tanokrom</option>
                <option>Takoradi</option>
                <option>Beach Road</option>
                <option>Sekondi</option>
              </select>

              <input
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Full name"
                className="w-full border border-gray-400 rounded p-3 bg-gray-50"
                required
              />

              <input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email address"
                className="w-full border border-gray-400 rounded p-3 bg-gray-50"
                required
              />

              <input
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Phone number"
                className="w-full border border-gray-400 rounded p-3 bg-gray-50"
                required
              />

              <select
                name="dressSize"
                value={formData.dressSize}
                onChange={handleChange}
                className="w-full border border-gray-400 rounded p-3 bg-gray-50"
                required
              >
                <option value="">Dress Size</option>
                <option>S</option>
                <option>M</option>
                <option>L</option>
                <option>XL</option>
                <option>XXL</option>
              </select>

              <input
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Address line"
                className="w-full border border-gray-400 rounded p-3 bg-gray-50"
                required
              />

              <div className="grid md:grid-cols-2 gap-3">
                <input
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="Town / City"
                  className="w-full border border-gray-400 rounded p-3 bg-gray-50"
                  required
                />
                <input
                  name="region"
                  value={formData.region}
                  onChange={handleChange}
                  placeholder="Region"
                  className="w-full border border-gray-400 rounded p-3 bg-gray-50"
                  required
                />
              </div>
            </div>

            <div className="mt-6">
              <button
                type="submit"
                className="px-6 py-3 bg-yellow-600 text-white rounded hover:bg-yellow-700 transition-colors"
              >
                Save Details
              </button>
            </div>
          </div>

          {/* Order Summary Column */}
          <aside className="bg-white border rounded p-4 shadow-sm">
            <h4 className="font-semibold mb-3">Order Summary</h4>
            <div className="text-sm text-gray-600 space-y-2">
              <div className="">
                <div className="flex justify-center">
                  <img 
                    src="/assets/productimg2.jpeg" 
                    alt="product" 
                    className="w-[210px] h-[220px] object-cover rounded-lg" 
                  />
                </div>
                <div className="text-xs text-gray-500">Qty: 1</div>
              </div>
              <div className="border-t pt-3 mt-3 flex justify-between font-medium">
                <span>Total</span>
                <span>GHS 350.90</span>
              </div>
            </div>
          </aside>
        </div>
      </form>
    </div>
  );
}