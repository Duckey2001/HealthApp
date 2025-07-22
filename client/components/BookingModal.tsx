import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Calendar,
  Clock,
  User,
  Phone,
  Mail,
  FileText,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  Heart,
  Stethoscope,
  AlertCircle,
  Star,
  MapPin
} from "lucide-react";

interface Provider {
  id: number;
  name: string;
  type: string;
  services: string[];
  rating: number;
  address: string;
  phone: string;
}

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  provider: Provider | null;
}

interface TimeSlot {
  time: string;
  available: boolean;
  urgent?: boolean;
}

export function BookingModal({ isOpen, onClose, provider }: BookingModalProps) {
  const [step, setStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [selectedService, setSelectedService] = useState<string>("");
  const [patientInfo, setPatientInfo] = useState({
    name: "",
    phone: "",
    email: "",
    symptoms: "",
    urgency: "normal"
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  // Generate calendar dates (next 30 days)
  const generateCalendarDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 0; i < 30; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      dates.push(date);
    }
    return dates;
  };

  // Generate time slots for selected date
  const generateTimeSlots = (date: Date | null): TimeSlot[] => {
    if (!date) return [];
    
    const slots: TimeSlot[] = [];
    const isToday = date.toDateString() === new Date().toDateString();
    const currentHour = new Date().getHours();
    
    // Generate slots from 8 AM to 6 PM
    for (let hour = 8; hour < 18; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        const timeString = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
        const isAvailable = !isToday || hour > currentHour;
        const isUrgent = Math.random() > 0.8; // Random urgent slots
        
        slots.push({
          time: timeString,
          available: isAvailable,
          urgent: isUrgent && isAvailable
        });
      }
    }
    
    return slots;
  };

  const calendarDates = generateCalendarDates();
  const timeSlots = generateTimeSlots(selectedDate);

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
    setSelectedTime("");
  };

  const handleNextStep = () => {
    if (step < 4) {
      setStep(step + 1);
    }
  };

  const handlePrevStep = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSubmitBooking = async () => {
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setBookingConfirmed(true);
    setStep(5);
  };

  const resetModal = () => {
    setStep(1);
    setSelectedDate(null);
    setSelectedTime("");
    setSelectedService("");
    setPatientInfo({
      name: "",
      phone: "",
      email: "",
      symptoms: "",
      urgency: "normal"
    });
    setBookingConfirmed(false);
    setIsSubmitting(false);
  };

  const handleClose = () => {
    resetModal();
    onClose();
  };

  if (!provider) return null;

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
              <Calendar className="w-4 h-4 text-white" />
            </div>
            <span>Book Appointment</span>
          </DialogTitle>
          <DialogDescription>
            Schedule your appointment with {provider.name}
          </DialogDescription>
        </DialogHeader>

        {/* Provider Info Header */}
        <Card className="bg-gradient-to-r from-primary/5 to-secondary/5 border-primary/20">
          <CardContent className="p-4">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
                <Stethoscope className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-health-text">{provider.name}</h3>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Badge variant="secondary">{provider.type}</Badge>
                  <div className="flex items-center">
                    <Star className="w-3 h-3 text-yellow-500 fill-current mr-1" />
                    {provider.rating}
                  </div>
                  <div className="flex items-center">
                    <MapPin className="w-3 h-3 mr-1" />
                    {provider.address}
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Progress Steps */}
        <div className="flex items-center justify-center space-x-4 py-4">
          {[1, 2, 3, 4].map((stepNum) => (
            <div key={stepNum} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                step >= stepNum 
                  ? 'bg-primary text-white' 
                  : 'bg-gray-200 text-gray-500'
              }`}>
                {stepNum < step || bookingConfirmed ? (
                  <CheckCircle2 className="w-4 h-4" />
                ) : (
                  stepNum
                )}
              </div>
              {stepNum < 4 && (
                <div className={`w-8 h-1 ml-2 rounded-full transition-colors ${
                  step > stepNum ? 'bg-primary' : 'bg-gray-200'
                }`} />
              )}
            </div>
          ))}
        </div>

        {/* Step Content */}
        <div className="min-h-[400px]">
          {/* Step 1: Select Service */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-health-text mb-4">Select Service</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {provider.services.map((service, index) => (
                    <Card 
                      key={index}
                      className={`cursor-pointer transition-all hover:shadow-md ${
                        selectedService === service 
                          ? 'ring-2 ring-primary bg-primary/5' 
                          : 'hover:bg-gray-50'
                      }`}
                      onClick={() => setSelectedService(service)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-medium text-health-text">{service}</h4>
                            <p className="text-sm text-muted-foreground">
                              Duration: {Math.floor(Math.random() * 30) + 15} min
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-primary">
                              M{Math.floor(Math.random() * 500) + 100}
                            </p>
                            <p className="text-xs text-muted-foreground">Fee</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Select Date */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-health-text mb-4">Select Date</h3>
                <div className="grid grid-cols-7 gap-2">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                    <div key={day} className="text-center text-sm font-medium text-muted-foreground p-2">
                      {day}
                    </div>
                  ))}
                  {calendarDates.map((date, index) => {
                    const isSelected = selectedDate?.toDateString() === date.toDateString();
                    const isToday = date.toDateString() === new Date().toDateString();
                    const isPast = date < new Date() && !isToday;
                    
                    return (
                      <Button
                        key={index}
                        variant={isSelected ? "default" : "ghost"}
                        className={`h-12 w-full ${
                          isPast 
                            ? 'opacity-50 cursor-not-allowed' 
                            : isToday 
                            ? 'border-2 border-primary' 
                            : ''
                        }`}
                        onClick={() => !isPast && handleDateSelect(date)}
                        disabled={isPast}
                      >
                        <div className="text-center">
                          <div className="text-sm">{date.getDate()}</div>
                          {isToday && <div className="text-xs">Today</div>}
                        </div>
                      </Button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Select Time */}
          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-health-text mb-4">
                  Select Time
                  {selectedDate && (
                    <span className="text-base font-normal text-muted-foreground ml-2">
                      for {selectedDate.toLocaleDateString()}
                    </span>
                  )}
                </h3>
                
                {selectedDate ? (
                  <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
                    {timeSlots.map((slot, index) => (
                      <Button
                        key={index}
                        variant={selectedTime === slot.time ? "default" : "outline"}
                        className={`h-12 ${
                          !slot.available 
                            ? 'opacity-50 cursor-not-allowed' 
                            : slot.urgent 
                            ? 'border-red-500 text-red-700 hover:bg-red-50' 
                            : ''
                        }`}
                        onClick={() => slot.available && setSelectedTime(slot.time)}
                        disabled={!slot.available}
                      >
                        <div className="text-center">
                          <div className="text-sm">{slot.time}</div>
                          {slot.urgent && (
                            <div className="text-xs text-red-600">Urgent</div>
                          )}
                        </div>
                      </Button>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    Please select a date first
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Step 4: Patient Information */}
          {step === 4 && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-health-text mb-4">Patient Information</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    value={patientInfo.name}
                    onChange={(e) => setPatientInfo({...patientInfo, name: e.target.value})}
                    placeholder="Enter your full name"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={patientInfo.phone}
                    onChange={(e) => setPatientInfo({...patientInfo, phone: e.target.value})}
                    placeholder="+266 XXXX XXXX"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={patientInfo.email}
                    onChange={(e) => setPatientInfo({...patientInfo, email: e.target.value})}
                    placeholder="your.email@example.com"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="urgency">Urgency Level</Label>
                  <Select value={patientInfo.urgency} onValueChange={(value) => setPatientInfo({...patientInfo, urgency: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="normal">Normal</SelectItem>
                      <SelectItem value="urgent">Urgent</SelectItem>
                      <SelectItem value="emergency">Emergency</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="symptoms">Symptoms / Reason for Visit</Label>
                <Textarea
                  id="symptoms"
                  value={patientInfo.symptoms}
                  onChange={(e) => setPatientInfo({...patientInfo, symptoms: e.target.value})}
                  placeholder="Please describe your symptoms or reason for the visit..."
                  rows={3}
                />
              </div>

              {/* Booking Summary */}
              <Card className="bg-gradient-to-r from-primary/5 to-secondary/5 border-primary/20">
                <CardHeader>
                  <CardTitle className="text-base">Booking Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex justify-between">
                    <span>Provider:</span>
                    <span className="font-medium">{provider.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Service:</span>
                    <span className="font-medium">{selectedService}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Date:</span>
                    <span className="font-medium">{selectedDate?.toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Time:</span>
                    <span className="font-medium">{selectedTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Estimated Fee:</span>
                    <span className="font-medium text-primary">M{Math.floor(Math.random() * 500) + 100}</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Step 5: Confirmation */}
          {step === 5 && bookingConfirmed && (
            <div className="text-center space-y-6 py-8">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-health-text mb-2">
                  Booking Confirmed!
                </h3>
                <p className="text-muted-foreground">
                  Your appointment has been successfully booked. You will receive a confirmation SMS and email shortly.
                </p>
              </div>
              
              <Card className="bg-gradient-to-r from-green-50 to-green-100 border-green-200">
                <CardContent className="p-6 space-y-3">
                  <div className="text-center">
                    <p className="font-semibold text-green-800">Booking Reference</p>
                    <p className="text-2xl font-bold text-green-600">HC-{Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-green-700 font-medium">Date & Time</p>
                      <p className="text-green-800">{selectedDate?.toLocaleDateString()} at {selectedTime}</p>
                    </div>
                    <div>
                      <p className="text-green-700 font-medium">Provider</p>
                      <p className="text-green-800">{provider.name}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>

        {/* Navigation Buttons */}
        {step < 5 && (
          <div className="flex justify-between pt-6 border-t">
            <Button 
              variant="outline" 
              onClick={handlePrevStep}
              disabled={step === 1}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Previous
            </Button>
            
            {step < 4 ? (
              <Button 
                onClick={handleNextStep}
                disabled={
                  (step === 1 && !selectedService) ||
                  (step === 2 && !selectedDate) ||
                  (step === 3 && !selectedTime)
                }
                className="bg-gradient-to-r from-primary to-secondary"
              >
                Next
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button 
                onClick={handleSubmitBooking}
                disabled={!patientInfo.name || !patientInfo.phone || isSubmitting}
                className="bg-gradient-to-r from-primary to-secondary"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                    Booking...
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    Confirm Booking
                  </>
                )}
              </Button>
            )}
          </div>
        )}

        {step === 5 && (
          <div className="flex justify-center pt-6 border-t">
            <Button 
              onClick={handleClose}
              className="bg-gradient-to-r from-primary to-secondary"
            >
              Close
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
