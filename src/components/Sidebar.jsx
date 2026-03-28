// import React from "react";
import React from "react";

const Sidebar = () => {
  return (
    <div className="bg-gray-900 text-white w-64 min-h-screen p-5">
      <h1 className="text-2xl font-bold mb-8">My Dashboard</h1>

      <ul className="space-y-4">
        <li className="hover:text-gray-400 cursor-pointer">Dashboard</li>
        <li className="hover:text-gray-400 cursor-pointer">Projects</li>
        <li className="hover:text-gray-400 cursor-pointer">Analytics</li>
        <li className="hover:text-gray-400 cursor-pointer">Settings</li>
        <li className="hover:text-gray-400 cursor-pointer">Profile</li>
      </ul>
    </div>
  );
};

export default Sidebar;
