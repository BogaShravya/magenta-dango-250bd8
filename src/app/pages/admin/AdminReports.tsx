import { AdminLayout } from "../../components/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { Input } from "../../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { mockInspections, mockVehicles } from "../../lib/mockData";
import { Download, Eye, FileText, Search, CheckCircle, XCircle, AlertTriangle } from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";

const statusColors = {
  pending: 'bg-slate-100 text-slate-700',
  in_progress: 'bg-blue-100 text-blue-700',
  completed: 'bg-green-100 text-green-700',
  approved: 'bg-emerald-100 text-emerald-700',
  rejected: 'bg-red-100 text-red-700',
};

const resultColors = {
  pass: 'bg-green-100 text-green-700',
  fail: 'bg-red-100 text-red-700',
  needs_attention: 'bg-amber-100 text-amber-700',
};

export function AdminReports() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const filteredInspections = mockInspections.filter(inspection => {
    const vehicle = mockVehicles.find(v => v.id === inspection.vehicleId);
    const matchesSearch = 
      vehicle?.vin.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vehicle?.make.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vehicle?.model.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilter = filterStatus === "all" || inspection.status === filterStatus;
    
    return matchesSearch && matchesFilter;
  });

  const handleDownloadReport = (inspectionId: string) => {
    toast.success("Report downloaded successfully");
  };

  const handleBulkExport = () => {
    toast.success("Exporting all reports to PDF...");
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Inspection Reports</h1>
            <p className="text-slate-600 mt-1">View and manage all inspection reports</p>
          </div>
          
          <Button onClick={handleBulkExport} className="gap-2">
            <Download className="size-4" />
            Bulk Export
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">Total Reports</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockInspections.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">Completed</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {mockInspections.filter(i => i.status === 'completed' || i.status === 'approved').length}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">In Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">
                {mockInspections.filter(i => i.status === 'in_progress').length}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">Pending</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-600">
                {mockInspections.filter(i => i.status === 'pending').length}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                <Input
                  placeholder="Search by VIN, make, or model..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="in_progress">In Progress</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Reports List */}
        <div className="space-y-4">
          {filteredInspections.map((inspection) => {
            const vehicle = mockVehicles.find(v => v.id === inspection.vehicleId);
            
            return (
              <Card key={inspection.id}>
                <CardContent className="pt-6">
                  <div className="flex flex-col lg:flex-row gap-4">
                    <div className="flex-1 space-y-3">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="font-semibold text-lg">
                            {vehicle?.year} {vehicle?.make} {vehicle?.model}
                          </h3>
                          <p className="text-sm text-slate-600">VIN: {vehicle?.vin}</p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <Badge className={statusColors[inspection.status]}>
                            {inspection.status.replace('_', ' ')}
                          </Badge>
                          {inspection.overallResult && (
                            <Badge className={resultColors[inspection.overallResult]}>
                              {inspection.overallResult === 'pass' && <CheckCircle className="size-3 mr-1" />}
                              {inspection.overallResult === 'fail' && <XCircle className="size-3 mr-1" />}
                              {inspection.overallResult === 'needs_attention' && <AlertTriangle className="size-3 mr-1" />}
                              {inspection.overallResult.replace('_', ' ')}
                            </Badge>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                        <div>
                          <span className="text-slate-600">Inspector:</span>
                          <span className="ml-2 font-medium">John Inspector</span>
                        </div>
                        <div>
                          <span className="text-slate-600">Location:</span>
                          <span className="ml-2 font-medium">{inspection.location}</span>
                        </div>
                        <div>
                          <span className="text-slate-600">Scheduled:</span>
                          <span className="ml-2 font-medium">{inspection.scheduledDate}</span>
                        </div>
                        {inspection.completedDate && (
                          <div>
                            <span className="text-slate-600">Completed:</span>
                            <span className="ml-2 font-medium">{inspection.completedDate}</span>
                          </div>
                        )}
                      </div>

                      {inspection.inspectorNotes && (
                        <div className="pt-2 border-t">
                          <p className="text-sm text-slate-600">
                            <span className="font-medium">Notes:</span> {inspection.inspectorNotes}
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="flex lg:flex-col gap-2 lg:w-40">
                      <Button variant="outline" size="sm" className="flex-1 gap-2">
                        <Eye className="size-4" />
                        View
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="flex-1 gap-2"
                        onClick={() => handleDownloadReport(inspection.id)}
                      >
                        <Download className="size-4" />
                        PDF
                      </Button>
                      {inspection.status === 'completed' && (
                        <>
                          <Button size="sm" className="flex-1 bg-green-600 hover:bg-green-700">
                            Approve
                          </Button>
                          <Button variant="outline" size="sm" className="flex-1 text-red-600">
                            Reject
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

        {filteredInspections.length === 0 && (
          <Card>
            <CardContent className="py-12 text-center">
              <FileText className="size-12 mx-auto text-slate-400 mb-4" />
              <p className="text-slate-500">No reports found matching your search criteria.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </AdminLayout>
  );
}
