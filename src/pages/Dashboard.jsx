import DashboardCards from '../components/DashboardCards';

const Dashboard = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
      <DashboardCards />
      {/* Add more dashboard components here */}
    </div>
  );
};

export default Dashboard;