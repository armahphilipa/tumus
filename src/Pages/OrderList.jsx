import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth, db } from "../firebaseConfig";
import { doc, updateDoc, collection, getDocs, getDoc } from "firebase/firestore";

// Dummy data with matching status values
const dummyOrders = [
  {
    id: "CMP801",
    userName: "Natali Craig",
    userAvatar: "https://i.pravatar.cc/40?img=1",
    dressSize: "XXL",
    branch: "Effiakuma",
    createdAt: new Date(),
    status: "Awaiting Approval",
  },
  {
    id: "CMP802",
    userName: "Kate Morrison",
    userAvatar: "https://i.pravatar.cc/40?img=2",
    dressSize: "L",
    branch: "Takoradi",
    createdAt: new Date(Date.now() - 86400000),
    status: "Approved",
  }
];

const statusOptions = ["Awaiting Approval", "Approved"];

const statusStyles = {
  "Awaiting Approval": "bg-yellow-100 text-yellow-800",
  "Approved": "bg-green-100 text-green-800",
  "default": "bg-gray-100 text-gray-800"
};

export default function OrderList() {
  const navigate = useNavigate();
  const [allOrders, setAllOrders] = useState(dummyOrders);
  const [filteredOrders, setFilteredOrders] = useState(dummyOrders);
  const [isAdmin, setIsAdmin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [editingOrderId, setEditingOrderId] = useState(null);
  const [useRealData, setUseRealData] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [activeItem, setActiveItem] = useState("/orders");
  const [searchTerm, setSearchTerm] = useState("");

  const navItems = [
    { path: "/dashboard", label: "Overview" },
    { path: "/orders", label: "OrderList" },
    { path: "/ecommerce", label: "Ecommerce" }
  ];

  const getStatusStyle = (status) => {
    return statusStyles[status] || statusStyles.default;
  };

  useEffect(() => {
    const filtered = allOrders.filter(order => {
      const matchesId = order.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesBranch = order.branch.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesId || matchesBranch;
    });
    setFilteredOrders(filtered);
  }, [searchTerm, allOrders]);

  const handleLogout = async () => {
    try {
      await auth.signOut();
      navigate("/");
    } catch (error) {
      console.error("Error signing out: ", error);
    }
  };

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      if (!useRealData) {
        setIsAdmin(true);
        setAllOrders(dummyOrders);
        return;
      }
      
      setLoading(true);
      try {
        const user = auth.currentUser;
        if (user) {
          const userDoc = await getDoc(doc(db, "users", user.uid));
          setIsAdmin(userDoc.data()?.isAdmin || false);
        }

        const querySnapshot = await getDocs(collection(db, "orders"));
        const ordersData = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
          createdAt: doc.data().createdAt?.toDate?.() || new Date()
        }));
        setAllOrders(ordersData);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [useRealData]);

  const handleStatusChange = async (orderId, newStatus) => {
    const updatedOrders = allOrders.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    );
    setAllOrders(updatedOrders);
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
        setAllOrders(allOrders);
      }
    }
  };

  const formatDate = (date) => {
    if (!date) return "-";
    return new Date(date).toLocaleDateString();
  };

  return (
    <div className="flex flex-col md:flex-row h-screen bg-gray-50">
      {/* Mobile Menu Button */}
      <button 
        className="md:hidden fixed top-4 right-4 z-50 p-2 bg-blue-500 text-white rounded"
        onClick={() => document.getElementById('sidebar').classList.toggle('hidden')}
      >
        ☰
      </button>

      {/* Sidebar */}
      <aside 
        id="sidebar"
        className="hidden md:block w-full md:w-64 bg-white border-r p-4 flex-col fixed md:static h-full z-40"
      >
        <div>
          <h2 className="text-xl font-bold mb-6">Dashboard</h2>
          <ul className="space-y-2">
            {navItems.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  onClick={() => setActiveItem(item.path)}
                  className={`block p-2 rounded hover:bg-[#FFC300] hover:text-white ${
                    activeItem === item.path
                      ? "text-[#FFC300] font-semibold bg-yellow-50"
                      : "text-gray-700"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <button
          onClick={handleLogout}
          className="w-full text-left p-2 rounded hover:bg-red-500 hover:text-white text-gray-700 mt-auto"
        >
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-6 overflow-y-auto mt-16 md:mt-0">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-4">
          <h1 className="text-xl md:text-2xl font-bold">Order List</h1>
          <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
            <div className="relative flex-grow">
              <input
                type="text"
                placeholder="Search by Order ID or Branch..."
                className="w-full border border-gray-200 rounded px-3 py-2 pl-10 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <svg
                className="absolute left-3 top-3 h-4 w-4 text-gray-400"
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
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm md:text-base whitespace-nowrap"
            >
              {useRealData ? "Use Dummy Data" : "Use Real Data"}
            </button>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-8">Loading orders...</div>
        ) : (
          <div className="overflow-x-auto bg-white shadow rounded">
            {isMobile ? (
              // Mobile view
              <div className="space-y-4 p-4">
                {filteredOrders.length === 0 ? (
                  <div className="text-center py-4 text-gray-500">
                    {searchTerm ? "No matching orders found" : "No orders found"}
                  </div>
                ) : (
                  filteredOrders.map((order) => (
                    <div key={order.id} className="border rounded-lg p-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-medium">{order.userName || "Unknown User"}</p>
                          <p className="text-sm text-gray-500">Order #{order.id}</p>
                        </div>
                        <img
                          className="w-10 h-10 rounded-full"
                          src={order.userAvatar || "https://i.pravatar.cc/40"}
                          alt="avatar"
                        />
                      </div>
                      
                      <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
                        <div>
                          <p className="text-gray-500">Size</p>
                          <p>{order.dressSize || "-"}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Branch</p>
                          <p>{order.branch || "-"}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Date</p>
                          <p>{formatDate(order.createdAt)}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Status</p>
                          <div className="flex items-center gap-2">
                            <span className={`px-2 py-1 rounded text-xs ${getStatusStyle(order.status)}`}>
                              {order.status}
                            </span>
                            {isAdmin && (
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
                                    className="absolute right-0 mt-2 w-40 bg-white rounded-md shadow-lg z-50 border border-gray-200 max-h-60 overflow-y-auto"
                                    onClick={(e) => e.stopPropagation()}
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
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            ) : (
              // Desktop view
              <table className="min-w-full text-sm">
                <thead className="bg-gray-100 text-gray-600 uppercase text-xs leading-normal">
                  <tr>
                    <th className="py-3 px-6 text-left">Order ID</th>
                    <th className="py-3 px-6 text-left">User</th>
                    <th className="py-3 px-6 text-left">Dress Size</th>
                    <th className="py-3 px-6 text-left">Branch</th>
                    <th className="py-3 px-6 text-left">Date</th>
                    <th className="py-3 px-6 text-left">Status</th>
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
                        <td className="py-3 px-6">{order.branch || "-"}</td>
                        <td className="py-3 px-6">{formatDate(order.createdAt)}</td>
                        <td className="py-3 px-6">
                          <div className="flex items-center gap-2">
                            <span className={`px-2 py-1 rounded text-xs ${getStatusStyle(order.status)}`}>
                              {order.status}
                            </span>
                            {isAdmin && (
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
                            )}
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            )}
          </div>
        )}
      </main>
    </div>
  );
}