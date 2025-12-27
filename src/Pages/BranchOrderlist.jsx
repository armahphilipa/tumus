import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../firebaseConfig";
import { doc, updateDoc, collection, getDocs, getDoc } from "firebase/firestore";

// Dummy data for specific branch
const dummyOrders = [
  {
    id: "CMP801",
    userName: "Natali Craig",
    userAvatar: "https://i.pravatar.cc/40?img=1",
    dressSize: "XXL",
    branch: "Effiakuma", // Specific branch
    createdAt: new Date(),
    status: "Pending",
  },
  {
    id: "CMP802",
    userName: "Kate Morrison",
    userAvatar: "https://i.pravatar.cc/40?img=2",
    dressSize: "L",
    branch: "Effiakuma", // Specific branch
    createdAt: new Date(Date.now() - 86400000),
    status: "In Progress",
  },
  {
    id: "CMP803",
    userName: "John Doe",
    userAvatar: "https://i.pravatar.cc/40?img=3",
    dressSize: "M",
    branch: "Effiakuma", // Specific branch
    createdAt: new Date(Date.now() - 172800000),
    status: "Complete",
  }
];

const statusOptions = ["Pending", "In Progress", "Complete"];

const statusStyles = {
  "Pending": "bg-yellow-100 text-yellow-800",
  "In Progress": "bg-blue-100 text-blue-800",
  "Complete": "bg-green-100 text-green-800",
  "default": "bg-gray-100 text-gray-800"
};

export default function BranchOrderList() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingOrderId, setEditingOrderId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [useRealData, setUseRealData] = useState(false);
  
  // Set the specific branch you want to display
  const currentBranch = "Effiakuma";

  const getStatusStyle = (status) => {
    return statusStyles[status] || statusStyles.default;
  };

  useEffect(() => {
    const fetchData = async () => {
      if (!useRealData) {
        // Filter dummy data by branch
        const branchOrders = dummyOrders.filter(order => order.branch === currentBranch);
        setOrders(branchOrders);
        return;
      }
      
      setLoading(true);
      try {
        const querySnapshot = await getDocs(collection(db, "orders"));
        const ordersData = querySnapshot.docs
          .map(doc => ({
            id: doc.id,
            ...doc.data(),
            createdAt: doc.data().createdAt?.toDate?.() || new Date()
          }))
          .filter(order => order.branch === currentBranch); // Filter real data by branch
        
        setOrders(ordersData);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [useRealData]);

  const handleStatusChange = async (orderId, newStatus) => {
    const updatedOrders = orders.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    );
    setOrders(updatedOrders);
    setEditingOrderId(null);

    if (useRealData) {
      try {
        await updateDoc(doc(db, "orders", orderId), {
          status: newStatus,
          updatedAt: new Date().toISOString()
        });
      } catch (error) {
        console.error("Error updating status:", error);
        alert("Failed to update status");
        setOrders(orders);
      }
    }
  };

  const handleLogout = async () => {
    try {
      await auth.signOut();
      navigate("/");
    } catch (error) {
      console.error("Error signing out: ", error);
    }
  };

  const formatDate = (date) => {
    if (!date) return "-";
    return new Date(date).toLocaleDateString();
  };

  // Filter orders by search term (order ID)
  const filteredOrders = orders.filter(order => 
    order.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header with search and logout */}
      <header className="bg-white p-4 border-b border-gray-200 flex justify-between items-center">
        <h1 className="text-xl font-bold">{currentBranch} Orders</h1>
        <div className="flex items-center gap-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search by Order ID..."
              className="border border-gray-200 rounded px-3 py-1 pl-8"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <svg
              className="absolute left-2 top-2 h-4 w-4 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
          <button
            onClick={() => setUseRealData(!useRealData)}
            className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm"
          >
            {useRealData ? "Use Dummy" : "Use Real"}
          </button>
          <button
            onClick={handleLogout}
            className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-sm"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-4 overflow-y-auto">
        {loading ? (
          <div className="text-center py-8">Loading orders...</div>
        ) : (
          <div className="overflow-x-auto bg-white shadow rounded">
            <table className="min-w-full text-sm">
              <thead className="bg-gray-100 text-gray-600 uppercase text-xs leading-normal">
                <tr>
                  <th className="py-3 px-6 text-left">Order ID</th>
                  <th className="py-3 px-6 text-left">User</th>
                  <th className="py-3 px-6 text-left">Size</th>
                  <th className="py-3 px-6 text-left">Date</th>
                  <th className="py-3 px-6 text-left">Status</th>
                  <th className="py-3 px-6 text-left">Actions</th>
                </tr>
              </thead>
              <tbody className="text-gray-700">
                {filteredOrders.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="py-4 text-center text-gray-500">
                      {searchTerm ? "No matching orders found" : "No orders found"}
                    </td>
                  </tr>
                ) : (
                  filteredOrders.map((order) => (
                    <tr
                      key={order.id}
                      className="border-b border-gray-200 hover:bg-gray-50"
                    >
                      <td className="py-3 px-6">{order.id}</td>
                      <td className="py-3 px-6 flex items-center">
                        <img
                          className="w-6 h-6 rounded-full mr-2"
                          src={order.userAvatar || "https://i.pravatar.cc/40"}
                          alt="avatar"
                        />
                        {order.userName || "Unknown User"}
                      </td>
                      <td className="py-3 px-6">{order.dressSize || "-"}</td>
                      <td className="py-3 px-6">{formatDate(order.createdAt)}</td>
                      <td className="py-3 px-6">
                        <span className={`px-2 py-1 rounded text-xs ${getStatusStyle(order.status)}`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="py-3 px-6">
                        <div className="relative">
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              setEditingOrderId(editingOrderId === order.id ? null : order.id);
                            }}
                            className="text-gray-400 hover:text-gray-600 focus:outline-none"
                            aria-label="Edit status"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                            </svg>
                          </button>
                          
                          {editingOrderId === order.id && (
                            <div 
                              className="absolute left-0 mt-2 w-40 bg-white rounded-md shadow-lg z-50 border border-gray-200 max-h-60 overflow-y-auto"
                              onClick={(e) => e.stopPropagation()}
                              style={{
                                transform: 'translateX(calc(-100% + 2rem))',
                                left: '100%'
                              }}
                            >
                              <div className="py-1">
                                {statusOptions.map((status) => (
                                  <button
                                    key={status}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleStatusChange(order.id, status);
                                    }}
                                    className={`block w-full text-left px-4 py-2 text-xs ${order.status === status ? 'bg-gray-100 font-medium' : 'hover:bg-gray-50'}`}
                                  >
                                    {status}
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}