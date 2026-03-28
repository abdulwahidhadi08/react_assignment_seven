import React from "react";
// import React from "react";

const DashboardCard = ({ title, value, children }) => {
  return (
    <div className="bg-white shadow rounded-xl p-5 hover:shadow-lg transition">
      <h3 className="text-gray-500 text-sm">{title}</h3>
      <p className="text-2xl font-bold mt-2">{value}</p>

      <div className="text-sm text-gray-400 mt-2">{children}</div>
    </div>
  );
};

export default DashboardCard;
