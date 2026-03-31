import { Link } from "react-router";
import { CustomerLayout } from "../../components/CustomerLayout";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { mockInspections, mockVehicles } from "../../lib/mockData";
import { 
  Car, 
  FileText, 
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  Plus
} from "lucide-react";

export function CustomerDashboard() {
  // Filter inspections for customer's vehicles (mock - in real app would filter by customer ID)
  const myInspections = mockInspections.slice(0, 2);
  const myVehicles = mockVehicles.slice(0, 3);

  const stats = {
    totalVehicles: myVehicles.length,
    completedInspections: myInspections.filter(i => i.status === 'completed').length,
    pendingInspections: myInspections.filter(i => i.status === 'pending' || i.status === 'in_progress').length,
  };

  return (
    <CustomerLayout>
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
            <p className="text-slate-600 mt-1">Welcome back! Here's your vehicle overview</p>
          </div>
          
          <Link to="/customer/booking">
            <Button className="gap-2 bg-emerald-600 hover:bg-emerald-700">
              <Plus className="size-4" />
              Book Inspection
            </Button>
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">
                My Vehicles
              </CardTitle>
              <Car className="size-4 text-emerald-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalVehicles}</div>
              <p className="text-xs text-slate-600 mt-1">In your garage</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">
                Completed Reports
              </CardTitle>
              <CheckCircle2 className="size-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.completedInspections}</div>
              <p className="text-xs text-slate-600 mt-1">Available to view</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">
                Pending Inspections
              </CardTitle>
              <Clock className="size-4 text-amber-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.pendingInspections}</div>
              <p className="text-xs text-slate-600 mt-1">In progress</p>
            </CardContent>
          </Card>
        </div>

        {/* Recent Reports */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-slate-900">Recent Reports</h2>
            <Link to="/customer/reports">
              <Button variant="outline" size="sm">View All</Button>
            </Link>
          </div>

          {myInspections.length > 0 ? (
            <div className="space-y-4">
              {myInspections.map((inspection) => {
                const vehicle = myVehicles.find(v => v.id === inspection.vehicleId);
                return (
                  <Card key={inspection.id}>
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
                            <Badge className={
                              inspection.status === 'completed' ? 'bg-green-100 text-green-700' :
                              inspection.status === 'in_progress' ? 'bg-blue-100 text-blue-700' :
                              'bg-slate-100 text-slate-700'
                            }>
                              {inspection.status.replace('_', ' ')}
                            </Badge>
                          </div>

                          <div className="grid grid-cols-2 gap-3 text-sm mt-3">
                            <div>
                              <span className="text-slate-600">Date:</span>
                              <span className="ml-2 font-medium">{inspection.scheduledDate}</span>
                            </div>
                            <div>
                              <span className="text-slate-600">Location:</span>
                              <span className="ml-2 font-medium">{inspection.location}</span>
                            </div>
                          </div>

                          {inspection.status === 'completed' && inspection.overallResult && (
                            <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                              <div className="flex items-center gap-2">
                                <CheckCircle2 className="size-4 text-green-600" />
                                <p className="text-sm text-green-800 font-medium">
                                  Result: {inspection.overallResult.replace('_', ' ').toUpperCase()}
                                </p>
                              </div>
                            </div>
                          )}
                        </div>

                        <div className="flex flex-col gap-2">
                          {inspection.status === 'completed' && (
                            <>
                              <Button variant="outline" size="sm" className="gap-2">
                                <FileText className="size-4" />
                                View
                              </Button>
                              <Button variant="outline" size="sm" className="gap-2">
                                <Download className="size-4" />
                                PDF
                              </Button>
                            </>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          ) : (
            <Card>
              <CardContent className="py-12 text-center">
                <FileText className="size-12 mx-auto text-slate-400 mb-4" />
                <p className="text-slate-500 mb-4">No inspection reports yet</p>
                <Link to="/customer/booking">
                  <Button className="bg-emerald-600 hover:bg-emerald-700">
                    Book Your First Inspection
                  </Button>
                </Link>
              </CardContent>
            </Card>
          )}
        </div>

        {/* My Vehicles */}
        <div>
          <h2 className="text-xl font-semibold text-slate-900 mb-4">My Vehicles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {myVehicles.map((vehicle) => (
              <Card key={vehicle.id}>
                <CardHeader>
                  <CardTitle className="text-lg">
                    {vehicle.year} {vehicle.make}
                  </CardTitle>
                  <p className="text-sm text-slate-600">{vehicle.model}</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-600">VIN:</span>
                      <span className="font-medium text-xs">{vehicle.vin}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Color:</span>
                      <span className="font-medium">{vehicle.color}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Status:</span>
                      <Badge variant="outline" className="text-xs">
                        {vehicle.status.replace('_', ' ')}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </CustomerLayout>
  );
}
