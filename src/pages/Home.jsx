import { useState, useEffect } from "react";
import {
  Heart,
  Droplet,
  Bell,
  User,
  Users,
  Settings,
  LogOut,
  Activity,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  Clock,
  BarChart3,
  PieChart,
  Shield,
  Stethoscope,
  Smartphone,
  Calendar,
  FileText,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

// ─── MOCK DATA ───────────────────────────────────────────────────────────────
const mockUsers = {
  patient: {
    id: "p1",
    name: "John Smith",
    email: "john.smith@email.com",
    role: "patient",
    avatar: "https://i.pravatar.cc/150?img=1",
    doctorId: "d1",
    hydrationTarget: 2500, // ml per day
  },
  doctor: {
    id: "d1",
    name: "Dr. Sarah Johnson",
    email: "sarah.johnson@hospital.com",
    role: "doctor",
    avatar: "https://i.pravatar.cc/150?img=5",
    specialization: "Internal Medicine",
    patients: ["p1", "p2", "p3"],
  },
  admin: {
    id: "a1",
    name: "Admin User",
    email: "admin@healthsystem.com",
    role: "admin",
    avatar: "https://i.pravatar.cc/150?img=10",
  },
};

const mockPatients = [
  {
    id: "p1",
    name: "John Smith",
    age: 34,
    gender: "Male",
    hydrationLevel: 65, // percentage
    lastReading: "2024-01-15T10:30:00Z",
    status: "normal",
    dailyIntake: 1800,
    targetIntake: 2500,
  },
  {
    id: "p2",
    name: "Emily Davis",
    age: 28,
    gender: "Female",
    hydrationLevel: 42,
    lastReading: "2024-01-15T10:25:00Z",
    status: "low",
    dailyIntake: 1200,
    targetIntake: 2200,
  },
  {
    id: "p3",
    name: "Michael Brown",
    age: 45,
    gender: "Male",
    hydrationLevel: 82,
    lastReading: "2024-01-15T10:20:00Z",
    status: "high",
    dailyIntake: 2800,
    targetIntake: 2500,
  },
];

const generateHydrationHistory = (patientId, days = 7) => {
  const history = [];
  const now = new Date();
  for (let i = days * 24; i >= 0; i -= 2) {
    const time = new Date(now.getTime() - i * 60 * 60 * 1000);
    const baseLevel = 60 + Math.sin(i / 24) * 15;
    const variation = (Math.random() - 0.5) * 10;
    history.push({
      time: time.toISOString(),
      level: Math.round(Math.max(30, Math.min(95, baseLevel + variation))),
      intake: Math.floor(1500 + Math.random() * 1000),
    });
  }
  return history;
};

const mockNotifications = [
  {
    id: "n1",
    userId: "p1",
    type: "alert",
    title: "Low Hydration Alert",
    message: "Your hydration level has dropped to 45%. Please drink water immediately.",
    time: "2024-01-15T09:15:00Z",
    read: false,
    priority: "high",
  },
  {
    id: "n2",
    userId: "d1",
    type: "patient_alert",
    title: "Patient Alert",
    message: "John Smith's hydration level dropped significantly in the last hour.",
    time: "2024-01-15T09:15:00Z",
    read: false,
    priority: "high",
    patientId: "p1",
  },
  {
    id: "n3",
    userId: "p1",
    type: "reminder",
    title: "Hydration Reminder",
    message: "Time to drink water! You're 20% below your daily target.",
    time: "2024-01-15T08:00:00Z",
    read: true,
    priority: "medium",
  },
  {
    id: "n4",
    userId: "a1",
    type: "system",
    title: "System Alert",
    message: "3 patients have abnormal hydration levels requiring attention.",
    time: "2024-01-15T07:30:00Z",
    read: false,
    priority: "high",
  },
];

// ─── CHART COMPONENT ───────────────────────────────────────────────────────────
const SimpleChart = ({ data, color = "#3b82f6" }) => {
  const maxValue = Math.max(...data.map((d) => d.level));
  const minValue = Math.min(...data.map((d) => d.level));
  const range = maxValue - minValue || 1;

  const points = data
    .map((d, i) => {
      const x = (i / (data.length - 1)) * 100;
      const y = 100 - ((d.level - minValue) / range) * 80;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <div className="w-full h-32 bg-gray-50 rounded-lg p-2">
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <polyline
          points={points}
          fill="none"
          stroke={color}
          strokeWidth="2"
          className="drop-shadow-sm"
        />
        <polyline
          points={points}
          fill="none"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

// ─── LOGIN PAGE ───────────────────────────────────────────────────────────────
const LoginPage = ({ onLogin }) => {
  const [selectedRole, setSelectedRole] = useState("patient");
  const [email, setEmail] = useState(mockUsers.patient.email);
  const [password, setPassword] = useState("password");

  const handleRoleSelect = (role) => {
    setSelectedRole(role);
    setEmail(mockUsers[role].email);
    setPassword("password");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const user = mockUsers[selectedRole];
    if (user && email && password) {
      onLogin(user);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-cyan-100 p-4">
      <div className="w-full max-w-sm bg-white rounded-3xl shadow-xl p-8">
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Heart className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-800">HydraWatch</h1>
          <p className="text-gray-500 text-sm mt-1">Smart Healthcare Monitoring</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              placeholder="Enter your email"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              placeholder="Enter your password"
              required
            />
          </div>

          <div className="grid grid-cols-3 gap-2 mt-4">
            {["patient", "doctor", "admin"].map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => handleRoleSelect(role)}
                className={`py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                  selectedRole === role
                    ? "bg-blue-500 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {role.charAt(0).toUpperCase() + role.slice(1)}
              </button>
            ))}
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-blue-500 text-white rounded-xl font-medium hover:bg-blue-600 transition-colors mt-6"
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
};

// ─── PATIENT DASHBOARD ─────────────────────────────────────────────────────────
const PatientDashboard = ({ user, onLogout, onNavigate }) => {
  const [currentHydration, setCurrentHydration] = useState(65);
  const [notifications] = useState(
    mockNotifications.filter((n) => n.userId === user.id)
  );
  const [history, setHistory] = useState(generateHydrationHistory(user.id));

  useEffect(() => {
    const interval = setInterval(() => {
      const change = (Math.random() - 0.5) * 5;
      setCurrentHydration((prev) => {
        const newLevel = Math.round(Math.max(30, Math.min(95, prev + change)));
        setHistory((h) => [
          ...h.slice(1),
          { time: new Date().toISOString(), level: newLevel, intake: Math.floor(1500 + Math.random() * 1000) },
        ]);
        return newLevel;
      });
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;
  const status = currentHydration < 50 ? "low" : currentHydration > 80 ? "high" : "normal";
  const statusColor = status === "low" ? "text-red-500" : status === "high" ? "text-amber-500" : "text-green-500";

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm p-4 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full" />
          <div>
            <h2 className="font-semibold text-gray-800">{user.name}</h2>
            <p className="text-xs text-gray-500">Patient</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => onNavigate("notifications")}
            className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
          >
            <Bell className="w-6 h-6" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>
          <button onClick={onLogout} className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-4 overflow-y-auto">
        {/* Hydration Card */}
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Current Hydration</h3>
            <Droplet className={`w-6 h-6 ${statusColor}`} />
          </div>
          <div className="flex items-center justify-center my-6">
            <div className="relative w-32 h-32">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="#e5e7eb"
                  strokeWidth="8"
                  fill="none"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke={status === "low" ? "#ef4444" : status === "high" ? "#f59e0b" : "#10b981"}
                  strokeWidth="8"
                  fill="none"
                  strokeDasharray={`${Math.round(currentHydration) * 2.51} 251`}
                  className="transition-all duration-500"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-3xl font-bold text-gray-800">{Math.round(currentHydration)}%</span>
          </div>
            </div>
          </div>
          <div className="text-center">
            <p className={`text-sm font-medium ${statusColor} capitalize`}>{status} Hydration Level</p>
            <p className="text-xs text-gray-500 mt-1">
              Daily intake: 1,800ml / {user.hydrationTarget}ml
            </p>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <p className="text-xs text-gray-500">Today's Intake</p>
            <p className="text-xl font-bold text-gray-800">1.8L</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <p className="text-xs text-gray-500">Last Reading</p>
            <p className="text-xl font-bold text-gray-800">10:30 AM</p>
          </div>
        </div>

        {/* Chart */}
        <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">7-Day History</h3>
          <SimpleChart data={history} color="#3b82f6" />
        </div>

        {/* Recent Alerts */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">Recent Alerts</h3>
          <div className="space-y-2">
            {notifications.slice(0, 3).map((n) => (
              <div key={n.id} className="flex items-start space-x-3 p-2 bg-gray-50 rounded-lg">
                <AlertTriangle className="w-4 h-4 text-amber-500 mt-0.5" />
                <div className="flex-1">
                  <p className="text-xs font-medium text-gray-800">{n.title}</p>
                  <p className="text-xs text-gray-500">{n.message}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="bg-white border-t border-gray-200 p-4 flex justify-around">
        <button className="flex flex-col items-center text-blue-500">
          <Activity className="w-6 h-6" />
          <span className="text-xs mt-1">Dashboard</span>
        </button>
        <button
          onClick={() => onNavigate("history")}
          className="flex flex-col items-center text-gray-400"
        >
          <BarChart3 className="w-6 h-6" />
          <span className="text-xs mt-1">History</span>
        </button>
        <button
          onClick={() => onNavigate("settings")}
          className="flex flex-col items-center text-gray-400"
        >
          <Settings className="w-6 h-6" />
          <span className="text-xs mt-1">Settings</span>
        </button>
      </div>
    </div>
  );
};

// ─── DOCTOR DASHBOARD ──────────────────────────────────────────────────────────
const DoctorDashboard = ({ user, onLogout, onNavigate }) => {
  const [patients, setPatients] = useState(mockPatients);
  const [notifications] = useState(
    mockNotifications.filter((n) => n.userId === user.id)
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setPatients((prev) =>
        prev.map((p) => ({
          ...p,
          hydrationLevel: Math.round(Math.max(30, Math.min(95, p.hydrationLevel + (Math.random() - 0.5) * 8))),
          lastReading: new Date().toISOString(),
        }))
      );
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;
  const alertPatients = patients.filter((p) => p.status !== "normal");

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm p-4 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full" />
          <div>
            <h2 className="font-semibold text-gray-800">{user.name}</h2>
            <p className="text-xs text-gray-500">{user.specialization}</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => onNavigate("notifications")}
            className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
          >
            <Bell className="w-6 h-6" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>
          <button onClick={onLogout} className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-4 overflow-y-auto">
        {/* Stats Overview */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <p className="text-xs text-gray-500">Total Patients</p>
            <p className="text-2xl font-bold text-gray-800">{patients.length}</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <p className="text-xs text-gray-500">Alerts</p>
            <p className="text-2xl font-bold text-red-500">{alertPatients.length}</p>
          </div>
        </div>

        {/* Alert Patients */}
        {alertPatients.length > 0 && (
          <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
            <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center">
              <AlertTriangle className="w-4 h-4 text-red-500 mr-2" />
              Patients Needing Attention
            </h3>
            <div className="space-y-3">
              {alertPatients.map((p) => (
                <div key={p.id} className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                      <User className="w-5 h-5 text-red-500" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-800">{p.name}</p>
                      <p className="text-xs text-gray-500">Hydration: {p.hydrationLevel}%</p>
                    </div>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    p.status === "low" ? "bg-red-100 text-red-600" : "bg-amber-100 text-amber-600"
                  }`}>
                    {p.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* All Patients */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">All Patients</h3>
          <div className="space-y-3">
            {patients.map((p) => (
              <div
                key={p.id}
                onClick={() => onNavigate("patient-detail", p.id)}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100"
              >
                <div className="flex items-center space-x-3">
                  <img
                    src={`https://i.pravatar.cc/150?img=${p.id === "p1" ? 1 : p.id === "p2" ? 5 : 8}`}
                    alt={p.name}
                    className="w-10 h-10 rounded-full"
                  />
                  <div>
                    <p className="text-sm font-medium text-gray-800">{p.name}</p>
                    <p className="text-xs text-gray-500">Age: {p.age}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-gray-800">{Math.round(p.hydrationLevel)}%</p>
                  <p className="text-xs text-gray-500">
                    {p.hydrationLevel < 50 ? "↓" : p.hydrationLevel > 80 ? "↑" : "→"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="bg-white border-t border-gray-200 p-4 flex justify-around">
        <button className="flex flex-col items-center text-blue-500">
          <Stethoscope className="w-6 h-6" />
          <span className="text-xs mt-1">Patients</span>
        </button>
        <button
          onClick={() => onNavigate("analytics")}
          className="flex flex-col items-center text-gray-400"
        >
          <BarChart3 className="w-6 h-6" />
          <span className="text-xs mt-1">Analytics</span>
        </button>
        <button
          onClick={() => onNavigate("settings")}
          className="flex flex-col items-center text-gray-400"
        >
          <Settings className="w-6 h-6" />
          <span className="text-xs mt-1">Settings</span>
        </button>
      </div>
    </div>
  );
};

// ─── ADMIN DASHBOARD ───────────────────────────────────────────────────────────
const AdminDashboard = ({ user, onLogout, onNavigate }) => {
  const [stats] = useState({
    totalUsers: 156,
    totalDoctors: 24,
    totalPatients: 132,
    activeAlerts: 8,
    systemStatus: "operational",
  });

  const [notifications] = useState(
    mockNotifications.filter((n) => n.userId === user.id)
  );

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm p-4 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="font-semibold text-gray-800">{user.name}</h2>
            <p className="text-xs text-gray-500">Administrator</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => onNavigate("notifications")}
            className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
          >
            <Bell className="w-6 h-6" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>
          <button onClick={onLogout} className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-4 overflow-y-auto">
        {/* System Stats */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <p className="text-xs text-gray-500">Total Users</p>
            <p className="text-2xl font-bold text-gray-800">{stats.totalUsers}</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <p className="text-xs text-gray-500">Active Alerts</p>
            <p className="text-2xl font-bold text-red-500">{stats.activeAlerts}</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <p className="text-xs text-gray-500">Doctors</p>
            <p className="text-2xl font-bold text-gray-800">{stats.totalDoctors}</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <p className="text-xs text-gray-500">Patients</p>
            <p className="text-2xl font-bold text-gray-800">{stats.totalPatients}</p>
          </div>
        </div>

        {/* System Status */}
        <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">System Status</h3>
          <div className="flex items-center space-x-3">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-gray-800 capitalize">{stats.systemStatus}</span>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => onNavigate("users")}
              className="p-3 bg-blue-50 rounded-lg flex flex-col items-center"
            >
              <Users className="w-6 h-6 text-blue-500 mb-1" />
              <span className="text-xs font-medium text-gray-700">Manage Users</span>
            </button>
            <button
              onClick={() => onNavigate("analytics")}
              className="p-3 bg-purple-50 rounded-lg flex flex-col items-center"
            >
              <PieChart className="w-6 h-6 text-purple-500 mb-1" />
              <span className="text-xs font-medium text-gray-700">View Analytics</span>
            </button>
          </div>
        </div>

        {/* Recent Alerts */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">System Alerts</h3>
          <div className="space-y-2">
            {notifications.slice(0, 4).map((n) => (
              <div key={n.id} className="flex items-start space-x-3 p-2 bg-gray-50 rounded-lg">
                <AlertTriangle className="w-4 h-4 text-amber-500 mt-0.5" />
                <div className="flex-1">
                  <p className="text-xs font-medium text-gray-800">{n.title}</p>
                  <p className="text-xs text-gray-500">{n.message}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="bg-white border-t border-gray-200 p-4 flex justify-around">
        <button className="flex flex-col items-center text-blue-500">
          <Shield className="w-6 h-6" />
          <span className="text-xs mt-1">Overview</span>
        </button>
        <button
          onClick={() => onNavigate("users")}
          className="flex flex-col items-center text-gray-400"
        >
          <Users className="w-6 h-6" />
          <span className="text-xs mt-1">Users</span>
        </button>
        <button
          onClick={() => onNavigate("settings")}
          className="flex flex-col items-center text-gray-400"
        >
          <Settings className="w-6 h-6" />
          <span className="text-xs mt-1">Settings</span>
        </button>
      </div>
    </div>
  );
};

// ─── NOTIFICATIONS PAGE ────────────────────────────────────────────────────────
const NotificationsPage = ({ user, onBack }) => {
  const [notifications, setNotifications] = useState(
    mockNotifications.filter((n) => n.userId === user.id)
  );

  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <div className="bg-white shadow-sm p-4 flex items-center">
        <button onClick={onBack} className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg mr-2">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h2 className="font-semibold text-gray-800">Notifications</h2>
      </div>

      <div className="flex-1 p-4 overflow-y-auto">
        <div className="space-y-3">
          {notifications.map((n) => (
            <div
              key={n.id}
              onClick={() => markAsRead(n.id)}
              className={`p-4 rounded-xl shadow-sm cursor-pointer transition-all ${
                n.read ? "bg-white" : "bg-blue-50 border-l-4 border-blue-500"
              }`}
            >
              <div className="flex items-start space-x-3">
                <div className={`p-2 rounded-lg ${
                  n.priority === "high" ? "bg-red-100" : "bg-gray-100"
                }`}>
                  <AlertTriangle className={`w-4 h-4 ${
                    n.priority === "high" ? "text-red-500" : "text-gray-500"
                  }`} />
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-gray-800">{n.title}</h4>
                  <p className="text-xs text-gray-600 mt-1">{n.message}</p>
                  <p className="text-xs text-gray-400 mt-2">
                    {new Date(n.time).toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ─── HISTORY PAGE ───────────────────────────────────────────────────────────────
const HistoryPage = ({ user, onBack }) => {
  const [history] = useState(generateHydrationHistory(user.id, 14));

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <div className="bg-white shadow-sm p-4 flex items-center">
        <button onClick={onBack} className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg mr-2">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h2 className="font-semibold text-gray-800">Hydration History</h2>
      </div>

      <div className="flex-1 p-4 overflow-y-auto">
        <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">14-Day Trend</h3>
          <SimpleChart data={history} color="#3b82f6" />
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">Daily Records</h3>
          <div className="space-y-2">
            {history
              .filter((_, i) => i % 4 === 0)
              .slice(0, 7)
              .map((h, i) => (
                <div key={i} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0">
                  <span className="text-sm text-gray-600">
                    {new Date(h.time).toLocaleDateString()}
                  </span>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium text-gray-800">{h.level.toFixed(0)}%</span>
                    <Droplet className="w-4 h-4 text-blue-500" />
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── PATIENT DETAIL PAGE ───────────────────────────────────────────────────────
const PatientDetailPage = ({ patientId, onBack }) => {
  const patient = mockPatients.find((p) => p.id === patientId);
  const history = generateHydrationHistory(patientId, 30);
  const patientNotifications = mockNotifications.filter((n) => n.patientId === patientId);

  if (!patient) return null;

  const avgHydration = Math.round(history.reduce((sum, h) => sum + h.level, 0) / history.length);
  const minHydration = Math.min(...history.map((h) => h.level));
  const maxHydration = Math.max(...history.map((h) => h.level));
  const statusColor = patient.status === "low" ? "text-red-500" : patient.status === "high" ? "text-amber-500" : "text-green-500";

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <div className="bg-white shadow-sm p-4 flex items-center">
        <button onClick={onBack} className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg mr-2">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h2 className="font-semibold text-gray-800">Patient Details</h2>
      </div>

      <div className="flex-1 p-4 overflow-y-auto">
        {/* Patient Profile */}
        <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
          <div className="flex items-center space-x-4 mb-4">
            <img
              src={`https://i.pravatar.cc/150?img=${patientId === "p1" ? 1 : patientId === "p2" ? 5 : 8}`}
              alt={patient.name}
              className="w-16 h-16 rounded-full"
            />
            <div>
              <h3 className="text-lg font-bold text-gray-800">{patient.name}</h3>
              <p className="text-sm text-gray-500">Age: {patient.age} | {patient.gender}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="bg-gray-50 rounded-lg p-3">
              <p className="text-xs text-gray-500">Hydration Level</p>
              <p className={`text-xl font-bold ${statusColor}`}>{Math.round(patient.hydrationLevel)}%</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-3">
              <p className="text-xs text-gray-500">Daily Intake</p>
              <p className="text-xl font-bold text-gray-800">{patient.dailyIntake}ml</p>
            </div>
          </div>

          {/* Health Stats */}
          <div className="border-t border-gray-100 pt-3">
            <h4 className="text-xs font-medium text-gray-700 mb-2">Health Statistics</h4>
            <div className="grid grid-cols-3 gap-2">
              <div className="text-center">
                <p className="text-xs text-gray-500">Avg</p>
                <p className="text-sm font-bold text-gray-800">{avgHydration}%</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-gray-500">Min</p>
                <p className="text-sm font-bold text-red-500">{minHydration}%</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-gray-500">Max</p>
                <p className="text-sm font-bold text-green-500">{maxHydration}%</p>
              </div>
            </div>
          </div>
        </div>

        {/* Full History Chart */}
        <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">30-Day History</h3>
          <SimpleChart data={history} color="#3b82f6" />
        </div>

        {/* Recent Alerts */}
        {patientNotifications.length > 0 && (
          <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
            <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center">
              <AlertTriangle className="w-4 h-4 text-amber-500 mr-2" />
              Recent Alerts
            </h3>
            <div className="space-y-2">
              {patientNotifications.map((n) => (
                <div key={n.id} className="p-3 bg-gray-50 rounded-lg">
                  <p className="text-xs font-medium text-gray-800">{n.title}</p>
                  <p className="text-xs text-gray-500">{n.message}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Report Section */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center">
            <FileText className="w-4 h-4 text-blue-500 mr-2" />
            Health Report
          </h3>
          <div className="space-y-2">
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-xs text-gray-600">Last Checkup</span>
              <span className="text-xs text-gray-800">2 weeks ago</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-xs text-gray-600">Doctor</span>
              <span className="text-xs text-gray-800">Dr. Sarah Johnson</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-xs text-gray-600">Status</span>
              <span className={`text-xs font-medium capitalize ${statusColor}`}>{patient.status}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── SETTINGS PAGE ───────────────────────────────────────────────────────────────
const SettingsPage = ({ user, onBack, onLogout }) => {
  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <div className="bg-white shadow-sm p-4 flex items-center">
        <button onClick={onBack} className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg mr-2">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h2 className="font-semibold text-gray-800">Settings</h2>
      </div>

      <div className="flex-1 p-4 overflow-y-auto">
        <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
          <div className="flex items-center space-x-4 mb-4">
            <img src={user.avatar} alt={user.name} className="w-16 h-16 rounded-full" />
            <div>
              <h3 className="font-medium text-gray-800">{user.name}</h3>
              <p className="text-sm text-gray-500 capitalize">{user.role}</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-sm text-gray-600">Email</span>
              <span className="text-sm text-gray-800">{user.email}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-sm text-gray-600">Notifications</span>
              <span className="text-sm text-green-600">Enabled</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-sm text-gray-600">Dark Mode</span>
              <span className="text-sm text-gray-800">Off</span>
            </div>
          </div>
        </div>

        <button
          onClick={onLogout}
          className="w-full py-3 bg-red-500 text-white rounded-xl font-medium hover:bg-red-600 transition-colors"
        >
          Sign Out
        </button>
      </div>
    </div>
  );
};

// ─── USERS PAGE (ADMIN) ────────────────────────────────────────────────────────
const UsersPage = ({ onBack, onNavigate }) => {
  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <div className="bg-white shadow-sm p-4 flex items-center">
        <button onClick={onBack} className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg mr-2">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h2 className="font-semibold text-gray-800">User Management</h2>
      </div>

      <div className="flex-1 p-4 overflow-y-auto">
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h3 className="text-xs font-medium text-gray-500 mb-2">Patients</h3>
          <div className="space-y-2 mb-4">
            {mockPatients.map((p) => (
              <div
                key={p.id}
                onClick={() => onNavigate("patient-detail", p.id)}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100"
              >
                <div className="flex items-center space-x-3">
                  <img
                    src={`https://i.pravatar.cc/150?img=${p.id === "p1" ? 1 : p.id === "p2" ? 5 : 8}`}
                    alt={p.name}
                    className="w-10 h-10 rounded-full"
                  />
                  <div>
                    <p className="text-sm font-medium text-gray-800">{p.name}</p>
                    <p className="text-xs text-gray-500">Age: {p.age}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-gray-800">{Math.round(p.hydrationLevel)}%</p>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    p.status === "low" ? "bg-red-100 text-red-600" : p.status === "high" ? "bg-amber-100 text-amber-600" : "bg-green-100 text-green-600"
                  }`}>
                    {p.status}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <h3 className="text-xs font-medium text-gray-500 mb-2">Doctors</h3>
          <div className="space-y-2">
            <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
              <img src="https://i.pravatar.cc/150?img=5" alt="Dr. Sarah" className="w-10 h-10 rounded-full" />
              <div>
                <p className="text-sm font-medium text-gray-800">Dr. Sarah Johnson</p>
                <p className="text-xs text-gray-500">Internal Medicine</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── ANALYTICS PAGE ────────────────────────────────────────────────────────────
const AnalyticsPage = ({ onBack }) => {
  const [data] = useState({
    avgHydration: 62,
    lowHydration: 15,
    highHydration: 8,
    totalReadings: 1247,
  });

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <div className="bg-white shadow-sm p-4 flex items-center">
        <button onClick={onBack} className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg mr-2">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h2 className="font-semibold text-gray-800">Analytics</h2>
      </div>

      <div className="flex-1 p-4 overflow-y-auto">
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <p className="text-xs text-gray-500">Avg Hydration</p>
            <p className="text-xl font-bold text-gray-800">{data.avgHydration}%</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <p className="text-xs text-gray-500">Low Hydration</p>
            <p className="text-xl font-bold text-red-500">{data.lowHydration}%</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <p className="text-xs text-gray-500">High Hydration</p>
            <p className="text-xl font-bold text-amber-500">{data.highHydration}%</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <p className="text-xs text-gray-500">Total Readings</p>
            <p className="text-xl font-bold text-gray-800">{data.totalReadings}</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">Hydration Distribution</h3>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span>Normal (50-80%)</span>
                <span>77%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: "77%" }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span>Low (&lt;50%)</span>
                <span>15%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-red-500 h-2 rounded-full" style={{ width: "15%" }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span>High (&gt;80%)</span>
                <span>8%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-amber-500 h-2 rounded-full" style={{ width: "8%" }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
// ─── ROOT APP ─────────────────────────────────────────────────────────────────
// ═══════════════════════════════════════════════════════════════════════════════
export default function App() {
  const [user, setUser] = useState(null);
  const [currentPage, setCurrentPage] = useState("login");
  const [pageParams, setPageParams] = useState(null);

  const handleLogin = (userData) => {
    setUser(userData);
    setCurrentPage(userData.role);
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage("login");
  };

  const navigateTo = (page, params = null) => {
    setPageParams(params);
    setCurrentPage(page);
  };

  const goBack = () => {
    if (user) {
      setCurrentPage(user.role);
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case "login":
        return <LoginPage onLogin={handleLogin} />;
      case "patient":
        return <PatientDashboard user={user} onLogout={handleLogout} onNavigate={navigateTo} />;
      case "doctor":
        return <DoctorDashboard user={user} onLogout={handleLogout} onNavigate={navigateTo} />;
      case "admin":
        return <AdminDashboard user={user} onLogout={handleLogout} onNavigate={navigateTo} />;
      case "notifications":
        return <NotificationsPage user={user} onBack={goBack} />;
      case "history":
        return <HistoryPage user={user} onBack={goBack} />;
      case "patient-detail":
        return <PatientDetailPage patientId={pageParams} onBack={goBack} />;
      case "settings":
        return <SettingsPage user={user} onBack={goBack} onLogout={handleLogout} />;
      case "users":
        return <UsersPage onBack={goBack} onNavigate={navigateTo} />;
      case "analytics":
        return <AnalyticsPage onBack={goBack} />;
      default:
        return <LoginPage onLogin={handleLogin} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-white rounded-3xl shadow-2xl overflow-hidden max-h-[90vh]">
        {renderPage()}
      </div>
    </div>
  );
}