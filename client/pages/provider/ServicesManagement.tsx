import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Stethoscope,
  Plus,
  Edit,
  Trash2,
  Clock,
  DollarSign,
} from "lucide-react";

export default function ServicesManagement() {
  const services = [
    {
      id: 1,
      name: "General Consultation",
      description: "Comprehensive medical examination and consultation",
      duration: "30 min",
      price: "M150",
      availability: "Mon-Fri: 9AM-5PM",
      active: true,
    },
    {
      id: 2,
      name: "Follow-up Consultation",
      description: "Follow-up visit for existing patients",
      duration: "15 min",
      price: "M80",
      availability: "Mon-Fri: 9AM-5PM",
      active: true,
    },
    {
      id: 3,
      name: "Blood Pressure Check",
      description: "Blood pressure monitoring and assessment",
      duration: "20 min",
      price: "M60",
      availability: "Mon-Sat: 8AM-4PM",
      active: true,
    },
    {
      id: 4,
      name: "Diabetes Consultation",
      description: "Specialized diabetes management consultation",
      duration: "45 min",
      price: "M200",
      availability: "Tue, Thu: 10AM-3PM",
      active: false,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-health-text">
            Services Management
          </h1>
          <p className="text-muted-foreground">
            Manage your offered services and availability
          </p>
        </div>
        <Button className="bg-gradient-to-r from-primary to-secondary">
          <Plus className="w-4 h-4 mr-2" />
          Add New Service
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service) => (
          <Card
            key={service.id}
            className="border-0 shadow-lg bg-white/80 backdrop-blur-sm"
          >
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center text-health-text">
                  <Stethoscope className="w-5 h-5 mr-2" />
                  {service.name}
                </CardTitle>
                <Badge
                  className={
                    service.active
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-100 text-gray-700"
                  }
                >
                  {service.active ? "Active" : "Inactive"}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                {service.description}
              </p>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center text-muted-foreground">
                    <Clock className="w-4 h-4 mr-1" />
                    Duration
                  </span>
                  <span className="font-medium">{service.duration}</span>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center text-muted-foreground">
                    <DollarSign className="w-4 h-4 mr-1" />
                    Price
                  </span>
                  <span className="font-medium text-primary">
                    {service.price}
                  </span>
                </div>
              </div>

              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-xs text-muted-foreground mb-1">
                  Availability:
                </p>
                <p className="text-sm font-medium">{service.availability}</p>
              </div>

              <div className="flex space-x-2">
                <Button variant="outline" size="sm" className="flex-1">
                  <Edit className="w-4 h-4 mr-1" />
                  Edit
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="text-red-600 border-red-300 hover:bg-red-50"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
