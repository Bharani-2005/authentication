import AdminDashboard from "./AdminDashboard";

const Dashboard = ({ user }) => {
  return (
    <div className="dashboard-container">
      <div className="dashboard-card">
        <h1>Welcome 👋</h1>
        <p>
          Logged in as <b>{user.email}</b>
        </p>
        <p>
          Role: <b>{user.role.toUpperCase()}</b>
        </p>

        {user.role === "admin" && <AdminDashboard />}
      </div>
    </div>
  );
};

export default Dashboard;
