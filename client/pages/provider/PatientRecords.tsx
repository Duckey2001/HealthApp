import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Users,
  Search,
  FileText,
  Upload,
  Eye,
  Calendar,
  Pill,
  Activity,
  Phone,
  Mail,
  MapPin,
  Plus,
} from "lucide-react";

interface PatientRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: string;
  address: string;
  bloodType: string;
  allergies: string[];
  lastVisit: string;
  totalVisits: number;
  medicalHistory: MedicalHistoryEntry[];
  prescriptions: Prescription[];
  labResults: LabResult[];
}

interface MedicalHistoryEntry {
  date: string;
  diagnosis: string;
  treatment: string;
  notes: string;
  doctor: string;
}

interface Prescription {
  medication: string;
  dosage: string;
  frequency: string;
  duration: string;
  prescribedDate: string;
}

interface LabResult {
  testName: string;
  result: string;
  normalRange: string;
  date: string;
  status: "normal" | "abnormal" | "critical";
}

export default function PatientRecords() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPatient, setSelectedPatient] = useState<PatientRecord | null>(
    null,
  );

  // Mock patient data
  const patients: PatientRecord[] = [
    {
      id: "PAT-001",
      name: "Mosa Tlali",
      email: "mosa.tlali@email.com",
      phone: "+266 5678 1234",
      dateOfBirth: "1985-03-15",
      gender: "Female",
      address: "Ha Abia, Maseru",
      bloodType: "O+",
      allergies: ["Penicillin", "Nuts"],
      lastVisit: "2024-01-10",
      totalVisits: 8,
      medicalHistory: [
        {
          date: "2024-01-10",
          diagnosis: "Hypertension",
          treatment: "Lifestyle changes, medication",
          notes: "Blood pressure elevated, prescribed ACE inhibitor",
          doctor: "Dr. Lerato Mohapi",
        },
        {
          date: "2023-12-15",
          diagnosis: "Common Cold",
          treatment: "Rest, fluids, symptomatic treatment",
          notes: "Mild viral infection, no complications",
          doctor: "Dr. Lerato Mohapi",
        },
      ],
      prescriptions: [
        {
          medication: "Lisinopril",
          dosage: "10mg",
          frequency: "Once daily",
          duration: "3 months",
          prescribedDate: "2024-01-10",
        },
      ],
      labResults: [
        {
          testName: "Blood Pressure",
          result: "140/90 mmHg",
          normalRange: "<120/80 mmHg",
          date: "2024-01-10",
          status: "abnormal",
        },
        {
          testName: "Blood Glucose",
          result: "95 mg/dL",
          normalRange: "70-100 mg/dL",
          date: "2024-01-10",
          status: "normal",
        },
      ],
    },
    {
      id: "PAT-002",
      name: "Thabo Mokoena",
      email: "thabo.mokoena@email.com",
      phone: "+266 5678 5678",
      dateOfBirth: "1978-07-22",
      gender: "Male",
      address: "Mafeteng, Lesotho",
      bloodType: "A+",
      allergies: ["Aspirin"],
      lastVisit: "2024-01-08",
      totalVisits: 12,
      medicalHistory: [
        {
          date: "2024-01-08",
          diagnosis: "Type 2 Diabetes",
          treatment: "Metformin, dietary changes",
          notes: "HbA1c slightly elevated, good compliance with medication",
          doctor: "Dr. Lerato Mohapi",
        },
      ],
      prescriptions: [
        {
          medication: "Metformin",
          dosage: "500mg",
          frequency: "Twice daily",
          duration: "6 months",
          prescribedDate: "2024-01-08",
        },
      ],
      labResults: [
        {
          testName: "HbA1c",
          result: "7.2%",
          normalRange: "<7.0%",
          date: "2024-01-08",
          status: "abnormal",
        },
      ],
    },
  ];

  const filteredPatients = patients.filter(
    (patient) =>
      patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patient.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patient.phone.includes(searchQuery),
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case "normal":
        return "bg-green-100 text-green-700";
      case "abnormal":
        return "bg-yellow-100 text-yellow-700";
      case "critical":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        <div>
          <h1 className="text-3xl font-bold text-health-text">
            Patient Records
          </h1>
          <p className="text-muted-foreground">
            Manage patient medical history and records
          </p>
        </div>
        <Button className="bg-gradient-to-r from-primary to-secondary">
          <Plus className="w-4 h-4 mr-2" />
          Add New Patient
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Patient List */}
        <div className="lg:col-span-1 space-y-4">
          {/* Search */}
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardContent className="p-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search patients..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </CardContent>
          </Card>

          {/* Patient List */}
          <div className="space-y-3">
            {filteredPatients.map((patient) => (
              <Card
                key={patient.id}
                className={`border-0 shadow-lg bg-white/80 backdrop-blur-sm cursor-pointer transition-all duration-300 hover:shadow-xl ${
                  selectedPatient?.id === patient.id
                    ? "ring-2 ring-primary"
                    : ""
                }`}
                onClick={() => setSelectedPatient(patient)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white font-semibold">
                      {patient.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-health-text">
                        {patient.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {patient.email}
                      </p>
                      <div className="flex items-center space-x-2 mt-1">
                        <Badge variant="outline" className="text-xs">
                          {patient.totalVisits} visits
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          Last:{" "}
                          {new Date(patient.lastVisit).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Patient Details */}
        <div className="lg:col-span-2">
          {selectedPatient ? (
            <div className="space-y-6">
              {/* Patient Info Header */}
              <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center text-white font-bold text-xl">
                      {selectedPatient.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <div className="flex-1">
                      <h2 className="text-2xl font-bold text-health-text">
                        {selectedPatient.name}
                      </h2>
                      <div className="grid grid-cols-2 gap-4 mt-2 text-sm">
                        <div className="flex items-center">
                          <Mail className="w-4 h-4 mr-2 text-muted-foreground" />
                          {selectedPatient.email}
                        </div>
                        <div className="flex items-center">
                          <Phone className="w-4 h-4 mr-2 text-muted-foreground" />
                          {selectedPatient.phone}
                        </div>
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-2 text-muted-foreground" />
                          Born:{" "}
                          {new Date(
                            selectedPatient.dateOfBirth,
                          ).toLocaleDateString()}
                        </div>
                        <div className="flex items-center">
                          <MapPin className="w-4 h-4 mr-2 text-muted-foreground" />
                          {selectedPatient.address}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge className="bg-green-100 text-green-700 mb-2">
                        {selectedPatient.totalVisits} Total Visits
                      </Badge>
                      <p className="text-sm text-muted-foreground">
                        Blood Type: {selectedPatient.bloodType}
                      </p>
                    </div>
                  </div>

                  {/* Allergies */}
                  {selectedPatient.allergies.length > 0 && (
                    <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                      <p className="text-sm font-medium text-red-800 mb-1">
                        ⚠️ Allergies:
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {selectedPatient.allergies.map((allergy, index) => (
                          <Badge
                            key={index}
                            className="bg-red-100 text-red-700"
                          >
                            {allergy}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Medical Records Tabs */}
              <Tabs defaultValue="history" className="space-y-4">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="history">Medical History</TabsTrigger>
                  <TabsTrigger value="prescriptions">Prescriptions</TabsTrigger>
                  <TabsTrigger value="lab-results">Lab Results</TabsTrigger>
                  <TabsTrigger value="documents">Documents</TabsTrigger>
                </TabsList>

                <TabsContent value="history">
                  <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <FileText className="w-5 h-5 mr-2" />
                        Medical History
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {selectedPatient.medicalHistory.map((entry, index) => (
                          <div
                            key={index}
                            className="border-l-4 border-primary pl-4 py-2"
                          >
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="font-semibold text-health-text">
                                {entry.diagnosis}
                              </h4>
                              <span className="text-sm text-muted-foreground">
                                {new Date(entry.date).toLocaleDateString()}
                              </span>
                            </div>
                            <p className="text-sm text-muted-foreground mb-1">
                              <strong>Treatment:</strong> {entry.treatment}
                            </p>
                            <p className="text-sm text-muted-foreground mb-1">
                              <strong>Notes:</strong> {entry.notes}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              <strong>Doctor:</strong> {entry.doctor}
                            </p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="prescriptions">
                  <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <Pill className="w-5 h-5 mr-2" />
                        Current Prescriptions
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {selectedPatient.prescriptions.map(
                          (prescription, index) => (
                            <div
                              key={index}
                              className="p-4 border border-gray-200 rounded-lg"
                            >
                              <div className="flex items-center justify-between mb-2">
                                <h4 className="font-semibold text-health-text">
                                  {prescription.medication}
                                </h4>
                                <Badge className="bg-blue-100 text-blue-700">
                                  Active
                                </Badge>
                              </div>
                              <div className="grid grid-cols-2 gap-4 text-sm">
                                <div>
                                  <span className="text-muted-foreground">
                                    Dosage:
                                  </span>{" "}
                                  {prescription.dosage}
                                </div>
                                <div>
                                  <span className="text-muted-foreground">
                                    Frequency:
                                  </span>{" "}
                                  {prescription.frequency}
                                </div>
                                <div>
                                  <span className="text-muted-foreground">
                                    Duration:
                                  </span>{" "}
                                  {prescription.duration}
                                </div>
                                <div>
                                  <span className="text-muted-foreground">
                                    Prescribed:
                                  </span>{" "}
                                  {new Date(
                                    prescription.prescribedDate,
                                  ).toLocaleDateString()}
                                </div>
                              </div>
                            </div>
                          ),
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="lab-results">
                  <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <Activity className="w-5 h-5 mr-2" />
                        Lab Results
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {selectedPatient.labResults.map((result, index) => (
                          <div
                            key={index}
                            className="p-4 border border-gray-200 rounded-lg"
                          >
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="font-semibold text-health-text">
                                {result.testName}
                              </h4>
                              <div className="flex items-center space-x-2">
                                <Badge
                                  className={getStatusColor(result.status)}
                                >
                                  {result.status}
                                </Badge>
                                <span className="text-sm text-muted-foreground">
                                  {new Date(result.date).toLocaleDateString()}
                                </span>
                              </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4 text-sm">
                              <div>
                                <span className="text-muted-foreground">
                                  Result:
                                </span>{" "}
                                <strong>{result.result}</strong>
                              </div>
                              <div>
                                <span className="text-muted-foreground">
                                  Normal Range:
                                </span>{" "}
                                {result.normalRange}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="documents">
                  <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <Upload className="w-5 h-5 mr-2" />
                        Medical Documents
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-center py-12">
                        <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                        <h3 className="text-lg font-semibold text-health-text mb-2">
                          Upload Medical Documents
                        </h3>
                        <p className="text-muted-foreground mb-4">
                          Upload lab results, X-rays, or other medical documents
                        </p>
                        <Button className="bg-gradient-to-r from-primary to-secondary">
                          <Upload className="w-4 h-4 mr-2" />
                          Upload Documents
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          ) : (
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardContent className="p-12 text-center">
                <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-health-text mb-2">
                  Select a Patient
                </h3>
                <p className="text-muted-foreground">
                  Choose a patient from the list to view their medical records
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
