import { useState } from "react";
import { useNavigate } from "react-router";
import { CustomerLayout } from "../../components/CustomerLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { Textarea } from "../../components/ui/textarea";
import { Calendar, MapPin, Clock, CreditCard, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

export function CustomerBooking() {
  const navigate = useNavigate();
  const [bookingType, setBookingType] = useState<'standard' | 'premium'>('standard');
  const [step, setStep] = useState(1);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (step < 3) {
      setStep(step + 1);
      return;
    }

    toast.success("Inspection booked successfully!");
    setTimeout(() => {
      navigate("/customer");
    }, 1500);
  };

  return (
    <CustomerLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Book Inspection</h1>
          <p className="text-slate-600 mt-1">Schedule a pre-delivery inspection for your vehicle</p>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center gap-2">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center">
              <div className={`flex items-center justify-center size-10 rounded-full border-2 ${
                step >= s 
                  ? 'bg-emerald-600 border-emerald-600 text-white' 
                  : 'border-slate-300 text-slate-400'
              }`}>
                {step > s ? <CheckCircle2 className="size-5" /> : s}
              </div>
              {s < 3 && (
                <div className={`w-20 h-0.5 ${
                  step > s ? 'bg-emerald-600' : 'bg-slate-300'
                }`} />
              )}
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Step 1: Vehicle Information */}
          {step === 1 && (
            <Card>
              <CardHeader>
                <CardTitle>Step 1: Vehicle Information</CardTitle>
                <CardDescription>Enter your vehicle details</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="vin">VIN Number</Label>
                    <Input id="vin" name="vin" required placeholder="1HGBH41JXMN109186" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="year">Year</Label>
                    <Input id="year" name="year" type="number" required placeholder="2024" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="make">Make</Label>
                    <Input id="make" name="make" required placeholder="Toyota" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="model">Model</Label>
                    <Input id="model" name="model" required placeholder="Camry" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="color">Color</Label>
                    <Input id="color" name="color" required placeholder="Silver" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="mileage">Current Mileage</Label>
                    <Input id="mileage" name="mileage" type="number" required placeholder="5000" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="notes">Additional Notes (Optional)</Label>
                  <Textarea
                    id="notes"
                    name="notes"
                    placeholder="Any specific areas of concern or additional information..."
                    rows={3}
                  />
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 2: Schedule & Location */}
          {step === 2 && (
            <Card>
              <CardHeader>
                <CardTitle>Step 2: Schedule & Location</CardTitle>
                <CardDescription>Choose your preferred date, time, and location</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="date">Preferred Date</Label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                      <Input id="date" name="date" type="date" required className="pl-10" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="time">Preferred Time</Label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                      <Input id="time" name="time" type="time" required className="pl-10" />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="location">Inspection Location</Label>
                  <Select name="location" required>
                    <SelectTrigger className="pl-10">
                      <MapPin className="absolute left-3 size-4 text-slate-400" />
                      <SelectValue placeholder="Select location" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="main">Main Dealership - Downtown</SelectItem>
                      <SelectItem value="center-a">Service Center A - North Side</SelectItem>
                      <SelectItem value="center-b">Service Center B - East Side</SelectItem>
                      <SelectItem value="mobile">Mobile Service (At your location)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address">Address (If mobile service)</Label>
                  <Input id="address" name="address" placeholder="123 Main Street, City, State, ZIP" />
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 3: Service Type & Payment */}
          {step === 3 && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Step 3: Choose Service Type</CardTitle>
                  <CardDescription>Select the inspection package that suits your needs</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Card 
                      className={`cursor-pointer transition-all ${
                        bookingType === 'standard' 
                          ? 'border-emerald-600 ring-2 ring-emerald-600' 
                          : 'hover:border-slate-400'
                      }`}
                      onClick={() => setBookingType('standard')}
                    >
                      <CardHeader>
                        <CardTitle className="text-lg">Standard Inspection</CardTitle>
                        <CardDescription>Comprehensive 150+ point inspection</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="text-3xl font-bold mb-4">$149</div>
                        <ul className="space-y-2 text-sm">
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="size-4 text-green-600" />
                            <span>150+ checkpoint inspection</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="size-4 text-green-600" />
                            <span>Detailed PDF report</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="size-4 text-green-600" />
                            <span>Photo documentation</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="size-4 text-green-600" />
                            <span>2-3 business days delivery</span>
                          </li>
                        </ul>
                      </CardContent>
                    </Card>

                    <Card 
                      className={`cursor-pointer transition-all ${
                        bookingType === 'premium' 
                          ? 'border-emerald-600 ring-2 ring-emerald-600' 
                          : 'hover:border-slate-400'
                      }`}
                      onClick={() => setBookingType('premium')}
                    >
                      <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2">
                          Premium Inspection
                          <Badge className="bg-amber-500">Popular</Badge>
                        </CardTitle>
                        <CardDescription>Everything in Standard + extras</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="text-3xl font-bold mb-4">$249</div>
                        <ul className="space-y-2 text-sm">
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="size-4 text-green-600" />
                            <span>All Standard features</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="size-4 text-green-600" />
                            <span>Priority scheduling</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="size-4 text-green-600" />
                            <span>Same-day report delivery</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="size-4 text-green-600" />
                            <span>Video walkthrough</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="size-4 text-green-600" />
                            <span>Direct inspector consultation</span>
                          </li>
                        </ul>
                      </CardContent>
                    </Card>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Payment Information</CardTitle>
                  <CardDescription>Enter your payment details (Demo - No actual charges)</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="cardNumber">Card Number</Label>
                    <div className="relative">
                      <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                      <Input 
                        id="cardNumber" 
                        name="cardNumber" 
                        placeholder="1234 5678 9012 3456" 
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="expiry">Expiry Date</Label>
                      <Input id="expiry" name="expiry" placeholder="MM/YY" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="cvv">CVV</Label>
                      <Input id="cvv" name="cvv" placeholder="123" />
                    </div>
                  </div>

                  <div className="pt-4 border-t">
                    <div className="flex justify-between items-center text-lg font-semibold">
                      <span>Total:</span>
                      <span className="text-emerald-600">
                        ${bookingType === 'premium' ? '249' : '149'}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-3">
            {step > 1 && (
              <Button
                type="button"
                variant="outline"
                onClick={() => setStep(step - 1)}
                className="flex-1"
              >
                Back
              </Button>
            )}
            <Button 
              type="submit"
              className="flex-1 bg-emerald-600 hover:bg-emerald-700"
            >
              {step === 3 ? 'Complete Booking' : 'Continue'}
            </Button>
          </div>
        </form>
      </div>
    </CustomerLayout>
  );
}
