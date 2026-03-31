import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { InspectorLayout } from "../../components/InspectorLayout";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { Textarea } from "../../components/ui/textarea";
import { Progress } from "../../components/ui/progress";
import { RadioGroup, RadioGroupItem } from "../../components/ui/radio-group";
import { Label } from "../../components/ui/label";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../../components/ui/accordion";
import { mockInspections, mockVehicles, checkpointTemplate, Checkpoint } from "../../lib/mockData";
import { 
  Camera, 
  Save, 
  Send, 
  MapPin, 
  Clock,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Upload
} from "lucide-react";
import { toast } from "sonner";

const statusIcons = {
  pass: <CheckCircle2 className="size-4 text-green-600" />,
  fail: <XCircle className="size-4 text-red-600" />,
  needs_attention: <AlertTriangle className="size-4 text-amber-600" />,
};

export function InspectionForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [inspection, setInspection] = useState(mockInspections.find(i => i.id === id));
  const [checkpoints, setCheckpoints] = useState(inspection?.checkpoints || checkpointTemplate);
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const vehicle = mockVehicles.find(v => v.id === inspection?.vehicleId);

  const totalCheckpoints = checkpoints.reduce((acc, section) => acc + section.checkpoints.length, 0);
  const completedCheckpoints = checkpoints.reduce((acc, section) => 
    acc + section.checkpoints.filter(cp => cp.status).length, 0
  );
  const progress = Math.round((completedCheckpoints / totalCheckpoints) * 100);

  const updateCheckpoint = (sectionId: string, checkpointId: string, updates: Partial<Checkpoint>) => {
    setCheckpoints(prev => prev.map(section => {
      if (section.id === sectionId) {
        return {
          ...section,
          checkpoints: section.checkpoints.map(cp => 
            cp.id === checkpointId 
              ? { ...cp, ...updates, timestamp: new Date().toISOString() }
              : cp
          ),
        };
      }
      return section;
    }));
    
    // Auto-save
    toast.success("Progress saved", { duration: 1000 });
  };

  const handlePhotoUpload = (sectionId: string, checkpointId: string) => {
    // Simulate photo upload
    const mockPhotoUrl = `https://picsum.photos/400/300?random=${Date.now()}`;
    const checkpoint = checkpoints
      .find(s => s.id === sectionId)?.checkpoints
      .find(cp => cp.id === checkpointId);
    
    if (checkpoint) {
      updateCheckpoint(sectionId, checkpointId, {
        photos: [...checkpoint.photos, mockPhotoUrl]
      });
      toast.success("Photo added");
    }
  };

  const handleSave = () => {
    toast.success("Inspection saved successfully");
  };

  const handleSubmit = () => {
    if (completedCheckpoints < totalCheckpoints) {
      toast.error("Please complete all checkpoints before submitting");
      return;
    }
    
    toast.success("Inspection submitted for review");
    setTimeout(() => {
      navigate("/inspector");
    }, 1500);
  };

  if (!inspection || !vehicle) {
    return (
      <InspectorLayout>
        <div className="text-center py-12">
          <p className="text-slate-500">Inspection not found</p>
        </div>
      </InspectorLayout>
    );
  }

  return (
    <InspectorLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <Card className="bg-gradient-to-r from-blue-600 to-blue-700 text-white border-0">
          <CardContent className="pt-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h1 className="text-2xl font-bold">
                  {vehicle.year} {vehicle.make} {vehicle.model}
                </h1>
                <p className="text-blue-100 mt-1">VIN: {vehicle.vin}</p>
              </div>
              <Badge className="bg-white text-blue-700">
                {inspection.status.replace('_', ' ')}
              </Badge>
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-center gap-2">
                <MapPin className="size-4" />
                <span>{inspection.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="size-4" />
                <span>{currentTime}</span>
              </div>
            </div>

            <div className="mt-4">
              <div className="flex items-center justify-between text-sm mb-2">
                <span>Progress</span>
                <span>{completedCheckpoints} / {totalCheckpoints} ({progress}%)</span>
              </div>
              <Progress value={progress} className="h-2 bg-blue-500" />
            </div>
          </CardContent>
        </Card>

        {/* Checkpoint Sections */}
        <Accordion type="multiple" defaultValue={["documents"]} className="space-y-4">
          {checkpoints.map((section) => {
            const sectionCompleted = section.checkpoints.filter(cp => cp.status).length;
            const sectionTotal = section.checkpoints.length;
            const sectionProgress = Math.round((sectionCompleted / sectionTotal) * 100);

            return (
              <AccordionItem key={section.id} value={section.id} className="border rounded-lg">
                <AccordionTrigger className="px-4 hover:no-underline">
                  <div className="flex items-center justify-between w-full pr-4">
                    <div className="flex items-center gap-3">
                      <span className="font-semibold">{section.name}</span>
                      <Badge variant="outline">
                        {sectionCompleted} / {sectionTotal}
                      </Badge>
                    </div>
                    <span className="text-sm text-slate-600">{sectionProgress}%</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="px-4 pb-4 space-y-4">
                    {section.checkpoints.map((checkpoint) => (
                      <Card key={checkpoint.id} className={`${
                        checkpoint.status === 'fail' ? 'border-red-300 bg-red-50' :
                        checkpoint.status === 'needs_attention' ? 'border-amber-300 bg-amber-50' :
                        checkpoint.status === 'pass' ? 'border-green-300 bg-green-50' :
                        ''
                      }`}>
                        <CardContent className="pt-4 space-y-3">
                          <div className="flex items-start justify-between">
                            <Label className="text-base font-medium">
                              {checkpoint.label}
                            </Label>
                            {checkpoint.status && statusIcons[checkpoint.status]}
                          </div>

                          <RadioGroup
                            value={checkpoint.status || ""}
                            onValueChange={(value) => 
                              updateCheckpoint(section.id, checkpoint.id, { 
                                status: value as 'pass' | 'fail' | 'needs_attention' 
                              })
                            }
                          >
                            <div className="flex gap-4">
                              <div className="flex items-center space-x-2">
                                <RadioGroupItem value="pass" id={`${checkpoint.id}-pass`} />
                                <Label htmlFor={`${checkpoint.id}-pass`} className="cursor-pointer">
                                  Pass
                                </Label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <RadioGroupItem value="fail" id={`${checkpoint.id}-fail`} />
                                <Label htmlFor={`${checkpoint.id}-fail`} className="cursor-pointer">
                                  Fail
                                </Label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <RadioGroupItem value="needs_attention" id={`${checkpoint.id}-attention`} />
                                <Label htmlFor={`${checkpoint.id}-attention`} className="cursor-pointer">
                                  Needs Attention
                                </Label>
                              </div>
                            </div>
                          </RadioGroup>

                          {checkpoint.status && checkpoint.status !== 'pass' && (
                            <div className="space-y-2">
                              <Label htmlFor={`${checkpoint.id}-severity`}>Severity</Label>
                              <RadioGroup
                                value={checkpoint.severity || ""}
                                onValueChange={(value) => 
                                  updateCheckpoint(section.id, checkpoint.id, { 
                                    severity: value as 'low' | 'medium' | 'high' 
                                  })
                                }
                              >
                                <div className="flex gap-4">
                                  <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="low" id={`${checkpoint.id}-low`} />
                                    <Label htmlFor={`${checkpoint.id}-low`}>Low</Label>
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="medium" id={`${checkpoint.id}-medium`} />
                                    <Label htmlFor={`${checkpoint.id}-medium`}>Medium</Label>
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="high" id={`${checkpoint.id}-high`} />
                                    <Label htmlFor={`${checkpoint.id}-high`}>High</Label>
                                  </div>
                                </div>
                              </RadioGroup>
                            </div>
                          )}

                          <div className="space-y-2">
                            <Label htmlFor={`${checkpoint.id}-notes`}>Notes</Label>
                            <Textarea
                              id={`${checkpoint.id}-notes`}
                              placeholder="Add any additional notes..."
                              value={checkpoint.notes}
                              onChange={(e) => 
                                updateCheckpoint(section.id, checkpoint.id, { notes: e.target.value })
                              }
                              rows={2}
                            />
                          </div>

                          <div className="space-y-2">
                            <Label>Photos</Label>
                            <div className="flex gap-2 flex-wrap">
                              {checkpoint.photos.map((photo, idx) => (
                                <img
                                  key={idx}
                                  src={photo}
                                  alt={`Checkpoint ${checkpoint.id} photo ${idx + 1}`}
                                  className="size-20 object-cover rounded border"
                                />
                              ))}
                              <Button
                                type="button"
                                variant="outline"
                                size="icon"
                                className="size-20"
                                onClick={() => handlePhotoUpload(section.id, checkpoint.id)}
                              >
                                <div className="text-center">
                                  <Camera className="size-6 mx-auto mb-1" />
                                  <span className="text-xs">Add Photo</span>
                                </div>
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>

        {/* Action Buttons */}
        <div className="sticky bottom-0 bg-white border-t shadow-lg p-4 -mx-6">
          <div className="max-w-4xl mx-auto flex gap-3">
            <Button
              variant="outline"
              className="flex-1 gap-2"
              onClick={handleSave}
            >
              <Save className="size-4" />
              Save Progress
            </Button>
            <Button
              className="flex-1 gap-2 bg-green-600 hover:bg-green-700"
              onClick={handleSubmit}
              disabled={progress < 100}
            >
              <Send className="size-4" />
              Submit for Review
            </Button>
          </div>
        </div>
      </div>
    </InspectorLayout>
  );
}
