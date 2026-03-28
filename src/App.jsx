import React from "react";
import DashboardLayout from "./components/DashboardLayout";
import DashboardCard from "./components/DashboardCard";

const App = () => {
  return (
    <DashboardLayout>
      <div className="grid grid-cols-2 gap-6">
        <DashboardCard title="Total Users" value="1,204">
          Active users this month
        </DashboardCard>

        <DashboardCard title="Total Projects" value="56">
          Ongoing projects
        </DashboardCard>

        <DashboardCard title="Revenue" value="$3,200">
          Last 30 days revenue
        </DashboardCard>

        <DashboardCard title="Active Sessions" value="89">
          Users online right now
        </DashboardCard>
      </div>
    </DashboardLayout>
  );
};

export default App;
