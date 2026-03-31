import { Link } from "react-router";
import { InspectorLayout } from "../../components/InspectorLayout";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { mockTasks, mockVehicles, mockInspections } from "../../lib/mockData";
import { 
  ClipboardList, 
  Clock, 
  AlertCircle, 
  CheckCircle2,
  Calendar,
  MapPin,
  ChevronRight
} from "lucide-react";

const priorityColors = {
  low: 'bg-blue-100 text-blue-700 border-blue-200',
  medium: 'bg-amber-100 text-amber-700 border-amber-200',
  high: 'bg-red-100 text-red-700 border-red-200',
};

export function InspectorDashboard() {
  const myTasks = mockTasks.filter(t => t.inspectorId === '2');
  
  const todayTasks = myTasks.filter(t => t.dueDate === '2026-03-22');
  const upcomingTasks = myTasks.filter(t => new Date(t.dueDate) > new Date('2026-03-22'));
  const overdueTasks = myTasks.filter(t => 
    new Date(t.dueDate) < new Date('2026-03-22') && t.status !== 'completed'
  );

  const completedToday = myTasks.filter(t => 
    t.status === 'completed' && t.dueDate === '2026-03-22'
  ).length;

  return (
    <InspectorLayout>
      <div className="max-w-6xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">My Tasks</h1>
          <p className="text-slate-600 mt-1">Manage your inspection assignments</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">
                Today's Tasks
              </CardTitle>
              <Clock className="size-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{todayTasks.length}</div>
              <p className="text-xs text-slate-600 mt-1">{completedToday} completed</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">
                Upcoming
              </CardTitle>
              <Calendar className="size-4 text-slate-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{upcomingTasks.length}</div>
              <p className="text-xs text-slate-600 mt-1">Next 7 days</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">
                In Progress
              </CardTitle>
              <ClipboardList className="size-4 text-amber-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {myTasks.filter(t => t.status === 'in_progress').length}
              </div>
              <p className="text-xs text-slate-600 mt-1">Active inspections</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">
                Completed
              </CardTitle>
              <CheckCircle2 className="size-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {myTasks.filter(t => t.status === 'completed').length}
              </div>
              <p className="text-xs text-slate-600 mt-1">All time</p>
            </CardContent>
          </Card>
        </div>

        {/* Overdue Tasks */}
        {overdueTasks.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-3">
              <AlertCircle className="size-5 text-red-600" />
              <h2 className="text-xl font-semibold text-slate-900">Overdue</h2>
              <Badge variant="destructive">{overdueTasks.length}</Badge>
            </div>
            <div className="space-y-3">
              {overdueTasks.map(task => <TaskCard key={task.id} task={task} />)}
            </div>
          </div>
        )}

        {/* Today's Tasks */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Clock className="size-5 text-blue-600" />
            <h2 className="text-xl font-semibold text-slate-900">Today</h2>
            <Badge>{todayTasks.length}</Badge>
          </div>
          {todayTasks.length > 0 ? (
            <div className="space-y-3">
              {todayTasks.map(task => <TaskCard key={task.id} task={task} />)}
            </div>
          ) : (
            <Card>
              <CardContent className="py-8 text-center text-slate-500">
                No tasks scheduled for today
              </CardContent>
            </Card>
          )}
        </div>

        {/* Upcoming Tasks */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Calendar className="size-5 text-slate-600" />
            <h2 className="text-xl font-semibold text-slate-900">Upcoming</h2>
            <Badge variant="outline">{upcomingTasks.length}</Badge>
          </div>
          {upcomingTasks.length > 0 ? (
            <div className="space-y-3">
              {upcomingTasks.map(task => <TaskCard key={task.id} task={task} />)}
            </div>
          ) : (
            <Card>
              <CardContent className="py-8 text-center text-slate-500">
                No upcoming tasks
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </InspectorLayout>
  );
}

function TaskCard({ task }: { task: any }) {
  const vehicle = mockVehicles.find(v => v.id === task.vehicleId);
  const inspection = mockInspections.find(i => i.id === task.inspectionId);

  return (
    <Card className="border-l-4" style={{ 
      borderLeftColor: task.priority === 'high' ? '#ef4444' : 
                        task.priority === 'medium' ? '#f59e0b' : '#3b82f6' 
    }}>
      <CardContent className="pt-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="font-semibold text-lg">
                  {vehicle?.year} {vehicle?.make} {vehicle?.model}
                </h3>
                <p className="text-sm text-slate-600">VIN: {vehicle?.vin}</p>
              </div>
              <Badge className={priorityColors[task.priority]}>
                {task.priority} priority
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm mt-3">
              <div className="flex items-center gap-2">
                <Calendar className="size-4 text-slate-500" />
                <div>
                  <p className="text-slate-600">Due Date</p>
                  <p className="font-medium">{task.dueDate}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="size-4 text-slate-500" />
                <div>
                  <p className="text-slate-600">Location</p>
                  <p className="font-medium">{inspection?.location || 'TBD'}</p>
                </div>
              </div>
            </div>

            {task.status === 'in_progress' && (
              <div className="mt-3 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                <p className="text-sm text-amber-800 font-medium">
                  Inspection in progress - Continue where you left off
                </p>
              </div>
            )}

            {task.status === 'completed' && (
              <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg flex items-center gap-2">
                <CheckCircle2 className="size-4 text-green-600" />
                <p className="text-sm text-green-800 font-medium">
                  Completed - Awaiting admin review
                </p>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-2">
            {task.status !== 'completed' && (
              <Link to={`/inspector/inspection/${task.inspectionId}`}>
                <Button className="gap-2">
                  {task.status === 'in_progress' ? 'Continue' : 'Start'}
                  <ChevronRight className="size-4" />
                </Button>
              </Link>
            )}
            {task.status === 'completed' && (
              <Link to={`/inspector/inspection/${task.inspectionId}`}>
                <Button variant="outline" className="gap-2">
                  View Report
                  <ChevronRight className="size-4" />
                </Button>
              </Link>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
