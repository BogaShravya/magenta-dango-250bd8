import { useState } from "react";
import { AdminLayout } from "../../components/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../../components/ui/dialog";
import { Label } from "../../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { Input } from "../../components/ui/input";
import { mockTasks, mockVehicles, Task } from "../../lib/mockData";
import { Calendar, Plus, Clock, AlertCircle } from "lucide-react";
import { toast } from "sonner";

const priorityColors = {
  low: 'bg-blue-100 text-blue-700',
  medium: 'bg-amber-100 text-amber-700',
  high: 'bg-red-100 text-red-700',
};

const statusColors = {
  pending: 'bg-slate-100 text-slate-700',
  in_progress: 'bg-blue-100 text-blue-700',
  completed: 'bg-green-100 text-green-700',
  overdue: 'bg-red-100 text-red-700',
};

export function AdminScheduling() {
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [view, setView] = useState<'list' | 'calendar'>('list');

  const handleAddTask = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const newTask: Task = {
      id: `t${tasks.length + 1}`,
      inspectionId: `i${tasks.length + 1}`,
      vehicleId: formData.get('vehicleId') as string,
      inspectorId: '2', // Mock inspector ID
      dueDate: formData.get('dueDate') as string,
      priority: formData.get('priority') as 'low' | 'medium' | 'high',
      status: 'pending',
    };

    setTasks([...tasks, newTask]);
    setIsAddDialogOpen(false);
    toast.success("Task scheduled successfully");
    e.currentTarget.reset();
  };

  const groupedTasks = {
    today: tasks.filter(t => t.dueDate === '2026-03-22'),
    upcoming: tasks.filter(t => new Date(t.dueDate) > new Date('2026-03-22')),
    overdue: tasks.filter(t => new Date(t.dueDate) < new Date('2026-03-22') && t.status !== 'completed'),
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Scheduling & Tasks</h1>
            <p className="text-slate-600 mt-1">Manage inspection assignments and deadlines</p>
          </div>
          
          <div className="flex gap-2">
            <Button
              variant={view === 'list' ? 'default' : 'outline'}
              onClick={() => setView('list')}
            >
              List View
            </Button>
            <Button
              variant={view === 'calendar' ? 'default' : 'outline'}
              onClick={() => setView('calendar')}
            >
              <Calendar className="size-4 mr-2" />
              Calendar
            </Button>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2">
                  <Plus className="size-4" />
                  Schedule Task
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Schedule New Inspection</DialogTitle>
                  <DialogDescription>Assign a vehicle to an inspector</DialogDescription>
                </DialogHeader>
                <form onSubmit={handleAddTask} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="vehicleId">Vehicle</Label>
                    <Select name="vehicleId" required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select vehicle" />
                      </SelectTrigger>
                      <SelectContent>
                        {mockVehicles.filter(v => v.status === 'pending' || v.status === 'assigned').map(vehicle => (
                          <SelectItem key={vehicle.id} value={vehicle.id}>
                            {vehicle.year} {vehicle.make} {vehicle.model} - {vehicle.vin}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="dueDate">Due Date</Label>
                    <Input id="dueDate" name="dueDate" type="date" required />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="priority">Priority</Label>
                    <Select name="priority" required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select priority" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex justify-end gap-2">
                    <Button type="button" variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button type="submit">Schedule Task</Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {view === 'list' ? (
          <div className="space-y-6">
            {/* Overdue Tasks */}
            {groupedTasks.overdue.length > 0 && (
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <AlertCircle className="size-5 text-red-600" />
                  <h2 className="text-xl font-semibold text-slate-900">Overdue Tasks</h2>
                  <Badge variant="destructive">{groupedTasks.overdue.length}</Badge>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {groupedTasks.overdue.map(task => <TaskCard key={task.id} task={task} />)}
                </div>
              </div>
            )}

            {/* Today's Tasks */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Clock className="size-5 text-blue-600" />
                <h2 className="text-xl font-semibold text-slate-900">Today</h2>
                <Badge>{groupedTasks.today.length}</Badge>
              </div>
              {groupedTasks.today.length > 0 ? (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {groupedTasks.today.map(task => <TaskCard key={task.id} task={task} />)}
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
                <Badge variant="outline">{groupedTasks.upcoming.length}</Badge>
              </div>
              {groupedTasks.upcoming.length > 0 ? (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {groupedTasks.upcoming.map(task => <TaskCard key={task.id} task={task} />)}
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
        ) : (
          <Card>
            <CardContent className="py-12 text-center">
              <Calendar className="size-12 mx-auto text-slate-400 mb-4" />
              <p className="text-slate-500">Calendar view coming soon</p>
            </CardContent>
          </Card>
        )}
      </div>
    </AdminLayout>
  );
}

function TaskCard({ task }: { task: Task }) {
  const vehicle = mockVehicles.find(v => v.id === task.vehicleId);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg">
              {vehicle?.year} {vehicle?.make} {vehicle?.model}
            </CardTitle>
            <p className="text-sm text-slate-600 mt-1">VIN: {vehicle?.vin}</p>
          </div>
          <div className="flex flex-col gap-2">
            <Badge className={priorityColors[task.priority]}>
              {task.priority}
            </Badge>
            <Badge className={statusColors[task.status]}>
              {task.status.replace('_', ' ')}
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-slate-600">Due Date:</span>
            <span className="font-medium">{task.dueDate}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-600">Inspector:</span>
            <span className="font-medium">John Inspector</span>
          </div>
          {vehicle?.ownerName && (
            <div className="flex justify-between">
              <span className="text-slate-600">Owner:</span>
              <span className="font-medium">{vehicle.ownerName}</span>
            </div>
          )}
        </div>
        <div className="flex gap-2 mt-4 pt-4 border-t">
          <Button variant="outline" size="sm" className="flex-1">
            View Details
          </Button>
          <Button size="sm" className="flex-1">
            Reassign
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
