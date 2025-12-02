import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend, LineChart, Line } from 'recharts';

const productData = [
  { category: 'Electronics', count: 120 },
  { category: 'Fashion', count: 80 },
  { category: 'Home & Living', count: 50 },
  { category: 'Food', count: 70 },
];

const userData = [
  { type: 'Users', value: 400 },
  { type: 'Vendors', value: 100 },
  { type: 'Admins', value: 20 },
];

const signupData = [
  { month: 'Jan', signups: 30 },
  { month: 'Feb', signups: 45 },
  { month: 'Mar', signups: 60 },
  { month: 'Apr', signups: 90 },
  { month: 'May', signups: 50 },
];

const COLORS = ['#8884d8', '#82ca9d', '#ffc658'];

export default function AdminAnalytics() {
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h2 className="text-2xl font-bold mb-6">Analytics & Charts</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Bar Chart */}
        <div className="bg-white rounded-lg shadow p-4">
          <h3 className="font-semibold mb-2">Products per Category</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={productData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="category" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="bg-white rounded-lg shadow p-4">
          <h3 className="font-semibold mb-2">User Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={userData}
                cx="50%"
                cy="50%"
                outerRadius={100}
                dataKey="value"
                label
              >
                {userData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Line Chart */}
        <div className="md:col-span-2 bg-white rounded-lg shadow p-4">
          <h3 className="font-semibold mb-2">Monthly Signups</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={signupData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="signups" stroke="#82ca9d" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
