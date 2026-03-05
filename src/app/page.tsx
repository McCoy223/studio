"use client";

import React, { useState } from "react";
import GradeForm from "@/components/GradeForm";
import AIRecommendations from "@/components/AIRecommendations";
import PrintableReport from "@/components/PrintableReport";
import { CalculatedSubject, ReportMetadata, SubjectGrade, DEFAULT_SUBJECTS } from "@/lib/grading";
import { GraduationCap, BarChart3, ChevronLeft, Download, FileText, CheckCircle2, Layout, Edit3 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function GradeWisePro() {
  const [isViewingReport, setIsViewingReport] = useState(false);
  
  // Lifted Form State
  const [studentName, setStudentName] = useState("");
  const [logoUrl, setLogoUrl] = useState<string | undefined>(undefined);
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
    headTeacherRemarks: "",
    template: "ntba-official"
  });
  const [subjectGrades, setSubjectGrades] = useState<SubjectGrade[]>(
    DEFAULT_SUBJECTS.map(name => ({ name, classRaw: 0, examRaw: 0 }))
  );

  const [calculatedResults, setCalculatedResults] = useState<CalculatedSubject[]>([]);

  const handlePrint = () => {
    window.print();
  };

  const handleCalculate = (name: string, results: CalculatedSubject[], meta: ReportMetadata, logo?: string) => {
    setCalculatedResults(results);
    setIsViewingReport(true);
  };

  const handleEdit = () => {
    setIsViewingReport(false);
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
      headTeacherRemarks: "",
      template: "ntba-official"
    });
    setSubjectGrades(DEFAULT_SUBJECTS.map(name => ({ name, classRaw: 0, examRaw: 0 })));
    setIsViewingReport(false);
  };

  return (
    <div className="min-h-screen pb-20 selection:bg-accent selection:text-accent-foreground">
      {/* Navigation Header - Hidden on Print */}
      <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-md border-b print:hidden">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-2 rounded-xl">
              <BarChart3 className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-black tracking-tight text-primary">
              GradeWise<span className="text-accent">Pro</span>
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs font-bold text-muted-foreground uppercase tracking-widest">
            <span className="hidden sm:inline">Official Academic System</span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 pt-12">
        {!isViewingReport ? (
          <div className="grid lg:grid-cols-2 gap-16 items-start print:hidden">
            <div className="space-y-8 lg:sticky lg:top-24 animate-in fade-in slide-in-from-left-8 duration-700">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/20 text-primary text-xs font-bold uppercase tracking-widest">
                  <Layout className="h-3 w-3" />
                  Multi-Template Generator
                </div>
                <h1 className="text-5xl lg:text-6xl font-black text-primary leading-[1.1]">
                  Terminal Report <span className="text-accent">Studio.</span>
                </h1>
                <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
                  Generate professional terminal reports with custom branding and multiple design templates.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-white rounded-2xl shadow-sm border border-primary/10">
                  <div className="text-3xl font-bold text-primary mb-1">3</div>
                  <div className="text-xs text-muted-foreground font-medium uppercase tracking-wide">Design Templates</div>
                </div>
                <div className="p-4 bg-white rounded-2xl shadow-sm border border-accent/10">
                  <div className="text-3xl font-bold text-accent mb-1">PDF</div>
                  <div className="text-xs text-muted-foreground font-medium uppercase tracking-wide">Ready for Export</div>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-bold uppercase tracking-widest text-primary flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4" /> Ready for Print
                </h3>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>• Custom Logo Upload</li>
                  <li>• Automatic Grade Normalization (50/50)</li>
                  <li>• Official NTBA Default Style</li>
                </ul>
              </div>
            </div>

            <div>
              <GradeForm 
                onCalculate={handleCalculate}
                studentName={studentName}
                setStudentName={setStudentName}
                logoUrl={logoUrl}
                setLogoUrl={setLogoUrl}
                metadata={metadata}
                setMetadata={setMetadata}
                subjectGrades={subjectGrades}
                setSubjectGrades={setSubjectGrades}
                onReset={handleReset}
              />
            </div>
          </div>
        ) : (
          <div className="space-y-12 pb-12">
            {/* Action Bar - Hidden on Print */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden">
              <div>
                <Button 
                  variant="ghost" 
                  onClick={handleEdit} 
                  className="mb-4 -ml-2 text-muted-foreground hover:text-primary transition-colors"
                >
                  <ChevronLeft className="h-4 w-4 mr-1" />
                  Edit Information
                </Button>
                <h1 className="text-4xl font-black text-primary tracking-tight">
                  Report Preview: <span className="text-accent">{studentName}</span>
                </h1>
              </div>
              <div className="flex gap-3">
                <Button onClick={handlePrint} variant="default" className="bg-primary hover:bg-primary/90 h-12 px-8 rounded-full shadow-lg text-white font-bold">
                  <Download className="mr-2 h-5 w-5" />
                  Export as PDF
                </Button>
                <Button onClick={handleEdit} variant="outline" className="h-12 px-6 rounded-full border-primary/20">
                  <Edit3 className="mr-2 h-4 w-4" />
                  Edit Scores
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-12 gap-12 print:block">
              <div className="xl:col-span-8 print:block">
                <div className="bg-white rounded-[2rem] p-12 print:p-0 print:bg-white flex justify-center shadow-inner border border-gray-100">
                  <PrintableReport 
                    studentName={studentName} 
                    results={calculatedResults} 
                    metadata={metadata} 
                    logoUrl={logoUrl}
                  />
                </div>
              </div>
              
              <div className="xl:col-span-4 space-y-8 print:hidden">
                <AIRecommendations studentName={studentName} results={calculatedResults} />
                
                <div className="bg-white rounded-3xl p-8 shadow-xl border border-primary/5 space-y-6">
                  <h3 className="text-xl font-bold text-primary flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    PDF Export Guide
                  </h3>
                  <div className="space-y-4">
                    <p className="text-sm text-muted-foreground font-medium">
                      For a perfect digital document:
                    </p>
                    <ul className="text-sm text-muted-foreground list-decimal pl-5 space-y-3 font-medium">
                      <li>Click <strong className="text-primary">Export as PDF</strong></li>
                      <li>Select <strong className="text-primary">Save as PDF</strong></li>
                      <li>Set Paper Size to <strong className="text-primary">A4</strong></li>
                      <li>Enable <strong className="text-primary">"Background Graphics"</strong></li>
                      <li>Set Margins to <strong className="text-primary">Default</strong> or <strong className="text-primary">None</strong></li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="mt-auto py-12 border-t bg-white print:hidden">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6 opacity-40 grayscale hover:opacity-100 transition-all">
          <div className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4" />
            <span className="text-sm font-bold tracking-tight">GradeWise Pro v1.5</span>
          </div>
          <p className="text-xs font-medium">© 2024 Academic Management System.</p>
        </div>
      </footer>
    </div>
  );
}