import { useState } from "react";
import { CustomerLayout } from "../../components/CustomerLayout";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { Input } from "../../components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../../components/ui/dialog";
import { mockInspections, mockVehicles } from "../../lib/mockData";
import { FileText, Download, Share2, Search, CheckCircle2, XCircle, AlertTriangle, Eye } from "lucide-react";
import { toast } from "sonner";

const resultColors = {
  pass: 'bg-green-100 text-green-700',
  fail: 'bg-red-100 text-red-700',
  needs_attention: 'bg-amber-100 text-amber-700',
};

export function CustomerReports() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedReport, setSelectedReport] = useState<string | null>(null);

  const myInspections = mockInspections.filter(i => i.status === 'completed');

  const filteredInspections = myInspections.filter(inspection => {
    const vehicle = mockVehicles.find(v => v.id === inspection.vehicleId);
    return (
      vehicle?.vin.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vehicle?.make.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vehicle?.model.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  const handleDownload = (id: string) => {
    toast.success("Downloading report as PDF...");
  };

  const handleShare = (id: string) => {
    toast.success("Share link copied to clipboard!");
  };

  const selectedInspection = mockInspections.find(i => i.id === selectedReport);
  const selectedVehicle = mockVehicles.find(v => v.id === selectedInspection?.vehicleId);

  return (
    <CustomerLayout>
      <div className="max-w-6xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">My Reports</h1>
          <p className="text-slate-600 mt-1">View and download your inspection reports</p>
        </div>

        {/* Search */}
        <Card>
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
              <Input
                placeholder="Search by VIN, make, or model..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardContent>
        </Card>

        {/* Reports List */}
        {filteredInspections.length > 0 ? (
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
                          {inspection.overallResult && (
                            <Badge className={resultColors[inspection.overallResult]}>
                              {inspection.overallResult === 'pass' && <CheckCircle2 className="size-3 mr-1" />}
                              {inspection.overallResult === 'fail' && <XCircle className="size-3 mr-1" />}
                              {inspection.overallResult === 'needs_attention' && <AlertTriangle className="size-3 mr-1" />}
                              {inspection.overallResult.replace('_', ' ').toUpperCase()}
                            </Badge>
                          )}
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
                            <span className="text-slate-600">Date:</span>
                            <span className="ml-2 font-medium">{inspection.completedDate}</span>
                          </div>
                          <div>
                            <span className="text-slate-600">Checkpoints:</span>
                            <span className="ml-2 font-medium">
                              {inspection.checkpoints.reduce((acc, s) => acc + s.checkpoints.length, 0)}
                            </span>
                          </div>
                        </div>

                        {inspection.inspectorNotes && (
                          <div className="pt-2 border-t">
                            <p className="text-sm text-slate-600">
                              <span className="font-medium">Inspector Notes:</span> {inspection.inspectorNotes}
                            </p>
                          </div>
                        )}
                      </div>

                      <div className="flex lg:flex-col gap-2 lg:w-40">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="flex-1 gap-2"
                          onClick={() => setSelectedReport(inspection.id)}
                        >
                          <Eye className="size-4" />
                          View
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="flex-1 gap-2"
                          onClick={() => handleDownload(inspection.id)}
                        >
                          <Download className="size-4" />
                          PDF
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="flex-1 gap-2"
                          onClick={() => handleShare(inspection.id)}
                        >
                          <Share2 className="size-4" />
                          Share
                        </Button>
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
              <p className="text-slate-500">
                {searchQuery ? "No reports found matching your search." : "No completed reports yet."}
              </p>
            </CardContent>
          </Card>
        )}

        {/* Report Detail Dialog */}
        <Dialog open={!!selectedReport} onOpenChange={() => setSelectedReport(null)}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                Inspection Report - {selectedVehicle?.year} {selectedVehicle?.make} {selectedVehicle?.model}
              </DialogTitle>
              <DialogDescription>
                VIN: {selectedVehicle?.vin}
              </DialogDescription>
            </DialogHeader>

            {selectedInspection && (
              <div className="space-y-6">
                {/* Summary */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-slate-600">Overall Result:</span>
                      <Badge className={selectedInspection.overallResult ? resultColors[selectedInspection.overallResult] : ''}>
                        {selectedInspection.overallResult?.replace('_', ' ').toUpperCase()}
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Inspection Date:</span>
                      <span className="font-medium">{selectedInspection.completedDate}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Location:</span>
                      <span className="font-medium">{selectedInspection.location}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Inspector:</span>
                      <span className="font-medium">John Inspector</span>
                    </div>
                  </CardContent>
                </Card>

                {/* Checkpoints */}
                <div className="space-y-3">
                  <h3 className="font-semibold text-lg">Inspection Details</h3>
                  {selectedInspection.checkpoints.map((section) => (
                    <Card key={section.id}>
                      <CardHeader>
                        <CardTitle className="text-base">{section.name}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          {section.checkpoints.slice(0, 3).map((checkpoint) => (
                            <div key={checkpoint.id} className="flex items-center justify-between text-sm">
                              <span className="text-slate-700">{checkpoint.label}</span>
                              <Badge variant="outline" className="text-xs">
                                {checkpoint.status || 'Not checked'}
                              </Badge>
                            </div>
                          ))}
                          {section.checkpoints.length > 3 && (
                            <p className="text-sm text-slate-500 pt-2">
                              +{section.checkpoints.length - 3} more checkpoints
                            </p>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Notes */}
                {selectedInspection.inspectorNotes && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Inspector Notes</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-slate-700">{selectedInspection.inspectorNotes}</p>
                    </CardContent>
                  </Card>
                )}

                <div className="flex gap-2">
                  <Button 
                    className="flex-1 gap-2"
                    onClick={() => handleDownload(selectedInspection.id)}
                  >
                    <Download className="size-4" />
                    Download PDF
                  </Button>
                  <Button 
                    variant="outline" 
                    className="flex-1 gap-2"
                    onClick={() => handleShare(selectedInspection.id)}
                  >
                    <Share2 className="size-4" />
                    Share Report
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </CustomerLayout>
  );
}
