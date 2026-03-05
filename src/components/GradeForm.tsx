"use client";

import React, { useState, useRef } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { GraduationCap, BookOpen, PenTool, ClipboardCheck, Trash2, FileText, Image as ImageIcon, X } from "lucide-react";
import { DEFAULT_SUBJECTS, SubjectGrade, calculateSubject, CalculatedSubject, ReportMetadata } from "@/lib/grading";

interface GradeFormProps {
  onCalculate: (studentName: string, results: CalculatedSubject[], metadata: ReportMetadata, logoUrl?: string) => void;
}

export default function GradeForm({ onCalculate }: GradeFormProps) {
  const [studentName, setStudentName] = useState("");
  const [logoUrl, setLogoUrl] = useState<string | undefined>(undefined);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [metadata, setMetadata] = useState<ReportMetadata>({
    academicYearStart: "2024",
    academicYearEnd: "2025",
    term: "First Term",
    class: "Basic 1",
    noOnRoll: "35",
    position: "1st",
    closingDate: "2024-12-15",
    nextTermBegins: "2025-01-08",
    attendance: "60",
    attendanceOutOf: "65",
    promotedTo: "",
    attitude: "Good",
    interest: "Sports",
    classTeacherRemarks: "",
    headTeacherRemarks: ""
  });

  const [subjectGrades, setSubjectGrades] = useState<SubjectGrade[]>(
    DEFAULT_SUBJECTS.map(name => ({ name, classRaw: 0, examRaw: 0 }))
  );

  const handleScoreChange = (index: number, field: "classRaw" | "examRaw", value: string) => {
    const numValue = Math.max(0, parseFloat(value) || 0);
    const updatedGrades = [...subjectGrades];
    if (field === "classRaw") updatedGrades[index].classRaw = Math.min(20, numValue);
    else updatedGrades[index].examRaw = Math.min(100, numValue);
    setSubjectGrades(updatedGrades);
  };

  const handleMetadataChange = (field: keyof ReportMetadata, value: string) => {
    setMetadata(prev => ({ ...prev, [field]: value }));
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeLogo = () => {
    setLogoUrl(undefined);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const results = subjectGrades.map(calculateSubject);
    onCalculate(studentName || "Student", results, metadata, logoUrl);
  };

  const handleReset = () => {
    setStudentName("");
    setLogoUrl(undefined);
    setMetadata({
      academicYearStart: "2024",
      academicYearEnd: "2025",
      term: "First Term",
      class: "Basic 1",
      noOnRoll: "35",
      position: "1st",
      closingDate: "2024-12-15",
      nextTermBegins: "2025-01-08",
      attendance: "60",
      attendanceOutOf: "65",
      promotedTo: "",
      attitude: "Good",
      interest: "Sports",
      classTeacherRemarks: "",
      headTeacherRemarks: ""
    });
    setSubjectGrades(DEFAULT_SUBJECTS.map(name => ({ name, classRaw: 0, examRaw: 0 })));
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-4xl mx-auto">
      {/* School Customization */}
      <Card className="border-none shadow-xl bg-white/80 backdrop-blur-sm overflow-hidden">
        <CardHeader className="bg-primary/5">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg text-primary">
              <ImageIcon className="h-6 w-6" />
            </div>
            <div>
              <CardTitle className="text-2xl font-bold tracking-tight">School Branding</CardTitle>
              <CardDescription>Upload the New Testament Baptist Academy logo.</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="relative group">
              <div className="w-32 h-32 rounded-2xl border-2 border-dashed border-primary/20 flex items-center justify-center bg-muted overflow-hidden">
                {logoUrl ? (
                  <img src={logoUrl} alt="Logo Preview" className="w-full h-full object-contain" />
                ) : (
                  <ImageIcon className="h-10 w-10 text-muted-foreground/40" />
                )}
              </div>
              {logoUrl && (
                <button 
                  type="button"
                  onClick={removeLogo}
                  className="absolute -top-2 -right-2 bg-destructive text-white p-1 rounded-full shadow-lg hover:scale-110 transition-transform"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            <div className="space-y-3 flex-1">
              <Label className="text-sm font-bold text-primary uppercase tracking-widest">School Logo (PNG/JPG)</Label>
              <Input 
                ref={fileInputRef}
                type="file" 
                accept="image/*" 
                onChange={handleLogoUpload}
                className="cursor-pointer file:bg-primary file:text-white file:border-none file:rounded file:px-3 file:py-1 file:mr-4 file:font-bold file:hover:bg-primary/90"
              />
              <p className="text-xs text-muted-foreground">Transparent PNG recommended for best results on PDF export.</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Student Info */}
      <Card className="border-none shadow-xl bg-white/80 backdrop-blur-sm">
        <CardHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-primary/10 rounded-lg text-primary">
              <GraduationCap className="h-6 w-6" />
            </div>
            <CardTitle className="text-2xl font-bold tracking-tight">Report Details</CardTitle>
          </div>
          <CardDescription>General information for the terminal report.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2 col-span-2">
              <Label>Student Full Name</Label>
              <Input
                placeholder="e.g. Jane Doe"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label>Academic Year Start</Label>
              <Input value={metadata.academicYearStart} onChange={(e) => handleMetadataChange("academicYearStart", e.target.value)} placeholder="2024" />
            </div>
            <div className="space-y-2">
              <Label>Academic Year End</Label>
              <Input value={metadata.academicYearEnd} onChange={(e) => handleMetadataChange("academicYearEnd", e.target.value)} placeholder="2025" />
            </div>
            <div className="space-y-2">
              <Label>Class</Label>
              <Input value={metadata.class} onChange={(e) => handleMetadataChange("class", e.target.value)} placeholder="Basic 1" />
            </div>
            <div className="space-y-2">
              <Label>Term</Label>
              <Input value={metadata.term} onChange={(e) => handleMetadataChange("term", e.target.value)} placeholder="First Term" />
            </div>
            <div className="space-y-2">
              <Label>No. on Roll</Label>
              <Input value={metadata.noOnRoll} onChange={(e) => handleMetadataChange("noOnRoll", e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Position</Label>
              <Input value={metadata.position} onChange={(e) => handleMetadataChange("position", e.target.value)} />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Academic Scores */}
      <Card className="border-none shadow-xl bg-white/80 backdrop-blur-sm">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-accent/10 rounded-lg text-accent-foreground">
                <BookOpen className="h-6 w-6" />
              </div>
              <CardTitle className="text-2xl font-bold tracking-tight">Academic Scores</CardTitle>
            </div>
            <div className="hidden sm:flex items-center gap-4 text-xs font-medium uppercase tracking-widest text-muted-foreground">
              <span className="flex items-center gap-1"><PenTool className="h-3 w-3" /> Class (/20)</span>
              <span className="flex items-center gap-1"><ClipboardCheck className="h-3 w-3" /> Exam (/100)</span>
            </div>
          </div>
          <CardDescription>Input raw scores. Weights (50/50) are applied automatically.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
            <div className="grid grid-cols-12 gap-4 px-2 py-2 border-b text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
              <div className="col-span-6 sm:col-span-8">Subject</div>
              <div className="col-span-3 sm:col-span-2 text-center">Class</div>
              <div className="col-span-3 sm:col-span-2 text-center">Exam</div>
            </div>
            {subjectGrades.map((subject, idx) => (
              <div key={subject.name} className="grid grid-cols-12 items-center gap-4 group">
                <div className="col-span-6 sm:col-span-8 text-sm font-medium">{subject.name}</div>
                <div className="col-span-3 sm:col-span-2">
                  <Input
                    type="number"
                    value={subject.classRaw || ""}
                    onChange={(e) => handleScoreChange(idx, "classRaw", e.target.value)}
                    className="text-center"
                  />
                </div>
                <div className="col-span-3 sm:col-span-2">
                  <Input
                    type="number"
                    value={subject.examRaw || ""}
                    onChange={(e) => handleScoreChange(idx, "examRaw", e.target.value)}
                    className="text-center"
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Assessment Metadata */}
      <Card className="border-none shadow-xl bg-white/80 backdrop-blur-sm">
        <CardHeader>
          <div className="flex items-center gap-3">
            <FileText className="h-6 w-6 text-emerald-500" />
            <CardTitle className="text-2xl font-bold tracking-tight">Remarks & Dates</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Closing Date</Label>
              <Input type="date" value={metadata.closingDate} onChange={(e) => handleMetadataChange("closingDate", e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Next Term Begins</Label>
              <Input type="date" value={metadata.nextTermBegins} onChange={(e) => handleMetadataChange("nextTermBegins", e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Attendance</Label>
              <div className="flex items-center gap-2">
                <Input value={metadata.attendance} onChange={(e) => handleMetadataChange("attendance", e.target.value)} placeholder="Days Present" />
                <span className="text-muted-foreground">/</span>
                <Input value={metadata.attendanceOutOf} onChange={(e) => handleMetadataChange("attendanceOutOf", e.target.value)} placeholder="Total Days" />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Promoted To</Label>
              <Input value={metadata.promotedTo} onChange={(e) => handleMetadataChange("promotedTo", e.target.value)} placeholder="Next Grade" />
            </div>
            <div className="space-y-2">
              <Label>Attitude</Label>
              <Input value={metadata.attitude} onChange={(e) => handleMetadataChange("attitude", e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Interest</Label>
              <Input value={metadata.interest} onChange={(e) => handleMetadataChange("interest", e.target.value)} />
            </div>
            <div className="space-y-2 col-span-2">
              <Label>Class Teacher's Remarks</Label>
              <Textarea value={metadata.classTeacherRemarks} onChange={(e) => handleMetadataChange("classTeacherRemarks", e.target.value)} />
            </div>
            <div className="space-y-2 col-span-2">
              <Label>Head Teacher's Remarks</Label>
              <Textarea value={metadata.headTeacherRemarks} onChange={(e) => handleMetadataChange("headTeacherRemarks", e.target.value)} />
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-col sm:flex-row gap-4">
        <Button 
          type="submit" 
          className="flex-1 h-14 text-lg font-bold shadow-lg bg-primary hover:bg-primary/90"
        >
          Generate Official Report
        </Button>
        <Button 
          type="button" 
          variant="outline" 
          onClick={handleReset}
          className="h-14 px-8"
        >
          <Trash2 className="h-5 w-5 mr-2" />
          Reset Form
        </Button>
      </div>
    </form>
  );
}
