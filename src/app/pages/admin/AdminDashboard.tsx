import { AdminLayout } from "../../components/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { mockVehicles, mockInspections, mockTasks } from "../../lib/mockData";
import { 
  Car, 
  ClipboardCheck, 
  TrendingUp, 
  Users,
  Clock,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from "recharts";

export function AdminDashboard() {
  const totalVehicles = mockVehicles.length;
  const completedInspections = mockInspections.filter(i => i.status === 'completed').length;
  const inProgressInspections = mockInspections.filter(i => i.status === 'in_progress').length;
  const pendingInspections = mockInspections.filter(i => i.status === 'pending').length;

  const passRate = 85; // Mock data
  const avgInspectionTime = 45; // minutes
  const activeInspectors = 3;

  const statusData = [
    { name: 'Pending', value: mockVehicles.filter(v => v.status === 'pending').length, color: '#94a3b8' },
    { name: 'Assigned', value: mockVehicles.filter(v => v.status === 'assigned').length, color: '#3b82f6' },
    { name: 'In Progress', value: mockVehicles.filter(v => v.status === 'in_progress').length, color: '#f59e0b' },
    { name: 'Completed', value: mockVehicles.filter(v => v.status === 'completed').length, color: '#10b981' },
    { name: 'Delivered', value: mockVehicles.filter(v => v.status === 'delivered').length, color: '#6366f1' },
  ];

  const weeklyData = [
    { day: 'Mon', inspections: 8 },
    { day: 'Tue', inspections: 12 },
    { day: 'Wed', inspections: 10 },
    { day: 'Thu', inspections: 15 },
    { day: 'Fri', inspections: 14 },
    { day: 'Sat', inspections: 6 },
    { day: 'Sun', inspections: 4 },
  ];

  const recentActivity = [
    { id: 1, action: 'Inspection completed', vehicle: 'Honda Accord', time: '2 hours ago', type: 'success' },
    { id: 2, action: 'New vehicle added', vehicle: 'Toyota Camry', time: '4 hours ago', type: 'info' },
    { id: 3, action: 'Inspector assigned', vehicle: 'Ford F-150', time: '5 hours ago', type: 'info' },
    { id: 4, action: 'Inspection started', vehicle: 'Honda Accord', time: '6 hours ago', type: 'warning' },
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-slate-600 mt-1">Overview of your inspection operations</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">
                Total Vehicles
              </CardTitle>
              <Car className="size-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalVehicles}</div>
              <p className="text-xs text-slate-600 mt-1">In inventory</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">
                Inspections Today
              </CardTitle>
              <ClipboardCheck className="size-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{completedInspections + inProgressInspections}</div>
              <p className="text-xs text-slate-600 mt-1">
                {completedInspections} completed, {inProgressInspections} in progress
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">
                Pass Rate
              </CardTitle>
              <TrendingUp className="size-4 text-emerald-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{passRate}%</div>
              <p className="text-xs text-slate-600 mt-1">This month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">
                Active Inspectors
              </CardTitle>
              <Users className="size-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activeInspectors}</div>
              <p className="text-xs text-slate-600 mt-1">On duty today</p>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Vehicle Status Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={statusData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {statusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Weekly Inspections</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="inspections" fill="#3b82f6" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity and Pending Tasks */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start gap-3 pb-3 border-b last:border-0">
                    <div className={`p-2 rounded-full ${
                      activity.type === 'success' ? 'bg-green-100' :
                      activity.type === 'warning' ? 'bg-amber-100' : 'bg-blue-100'
                    }`}>
                      {activity.type === 'success' ? (
                        <CheckCircle2 className="size-4 text-green-600" />
                      ) : activity.type === 'warning' ? (
                        <Clock className="size-4 text-amber-600" />
                      ) : (
                        <AlertCircle className="size-4 text-blue-600" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{activity.action}</p>
                      <p className="text-sm text-slate-600">{activity.vehicle}</p>
                      <p className="text-xs text-slate-500 mt-1">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Pending Inspections</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockTasks.filter(t => t.status === 'pending').map((task) => {
                  const vehicle = mockVehicles.find(v => v.id === task.vehicleId);
                  return (
                    <div key={task.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                      <div>
                        <p className="font-medium">{vehicle?.make} {vehicle?.model}</p>
                        <p className="text-sm text-slate-600">VIN: {vehicle?.vin}</p>
                        <p className="text-xs text-slate-500 mt-1">Due: {task.dueDate}</p>
                      </div>
                      <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                        task.priority === 'high' ? 'bg-red-100 text-red-700' :
                        task.priority === 'medium' ? 'bg-amber-100 text-amber-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {task.priority}
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}
