import React, { useState } from "react";
import { FiHome, FiLogOut, FiArrowLeftCircle, FiArrowRightCircle } from "react-icons/fi";
import { FaList, FaRegHeart } from "react-icons/fa";
import { RiPencilLine } from "react-icons/ri";
import { BiCog } from "react-icons/bi";

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);

  const menuItems = [
    { name: "Home", icon: <FiHome /> },
    { name: "Category", icon: <FaList /> },
    { name: "Favourite", icon: <FaRegHeart /> },
    { name: "Author", icon: <RiPencilLine /> },
    { name: "Settings", icon: <BiCog /> },
  ];

  return (
    <div className="flex">
      {/* Sidebar */}
      <div
        className={`${
          collapsed ? "w-20" : "w-64"
        } h-screen bg-white shadow-lg transition-width duration-300 relative`}
      >
        {/* Logo + Toggle */}
        <div className="flex items-center justify-between p-4 border-b">
          <p className={`font-bold text-lg transition-all ${collapsed ? "text-center w-full" : ""}`}>
            {collapsed ? "Logo" : "Big Logo"}
          </p>
          <button onClick={() => setCollapsed(!collapsed)} className="text-xl">
            {collapsed ? <FiArrowRightCircle /> : <FiArrowLeftCircle />}
          </button>
        </div>

        {/* Menu Items */}
        <ul className="mt-4">
          {menuItems.map((item, index) => (
            <li
              key={index}
              className="flex items-center gap-4 p-3 hover:bg-yellow-200 cursor-pointer font-semibold"
            >
              <span className="text-lg">{item.icon}</span>
              {!collapsed && <span>{item.name}</span>}
            </li>
          ))}
        </ul>

        {/* Footer */}
        <div className="absolute bottom-0 w-full p-4 border-t">
          <div className="flex items-center gap-4 cursor-pointer font-semibold hover:bg-yellow-200 p-2 rounded">
            <FiLogOut className="text-lg" />
            {!collapsed && <span>Logout</span>}
          </div>
        </div>
      </div>

      {/* Page Content */}
      <div className="flex-1 p-8">
        <h1 className="text-2xl font-bold">Page Content</h1>
        <p>This is your main page content area.</p>
      </div>
    </div>
  );
};

export default Sidebar;