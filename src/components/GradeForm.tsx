"use client";

import React, { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { GraduationCap, BookOpen, PenTool, ClipboardCheck, Trash2 } from "lucide-react";
import { DEFAULT_SUBJECTS, SubjectGrade, calculateSubject, CalculatedSubject } from "@/lib/grading";

interface GradeFormProps {
  onCalculate: (studentName: string, results: CalculatedSubject[]) => void;
}

export default function GradeForm({ onCalculate }: GradeFormProps) {
  const [studentName, setStudentName] = useState("");
  const [subjectGrades, setSubjectGrades] = useState<SubjectGrade[]>(
    DEFAULT_SUBJECTS.map(name => ({ name, classRaw: 0, examRaw: 0 }))
  );

  const handleScoreChange = (index: number, field: "classRaw" | "examRaw", value: string) => {
    const numValue = Math.max(0, parseFloat(value) || 0);
    const updatedGrades = [...subjectGrades];
    
    // Clamp values
    if (field === "classRaw") updatedGrades[index].classRaw = Math.min(20, numValue);
    else updatedGrades[index].examRaw = Math.min(100, numValue);
    
    setSubjectGrades(updatedGrades);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const results = subjectGrades.map(calculateSubject);
    onCalculate(studentName || "Student", results);
  };

  const handleReset = () => {
    setStudentName("");
    setSubjectGrades(DEFAULT_SUBJECTS.map(name => ({ name, classRaw: 0, examRaw: 0 })));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <Card className="border-none shadow-xl bg-white/80 backdrop-blur-sm">
        <CardHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-primary/10 rounded-lg text-primary">
              <GraduationCap className="h-6 w-6" />
            </div>
            <CardTitle className="text-2xl font-bold tracking-tight">Student Information</CardTitle>
          </div>
          <CardDescription>Enter the basic details of the student being assessed.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="studentName" className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Student Full Name</Label>
              <Input
                id="studentName"
                placeholder="e.g. Jane Doe"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                className="h-12 text-lg border-primary/20 focus:border-primary transition-all"
                required
              />
            </div>
          </div>
        </CardContent>
      </Card>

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
              <span className="flex items-center gap-1"><PenTool className="h-3 w-3" /> Class (Base 20)</span>
              <span className="flex items-center gap-1"><ClipboardCheck className="h-3 w-3" /> Exam (Base 100)</span>
            </div>
          </div>
          <CardDescription>Input raw scores for each subject. Weights (50/50) are applied automatically.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6">
            <div className="grid grid-cols-12 gap-4 px-2 py-2 border-b text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
              <div className="col-span-6 sm:col-span-8">Subject</div>
              <div className="col-span-3 sm:col-span-2 text-center">Class /20</div>
              <div className="col-span-3 sm:col-span-2 text-center">Exam /100</div>
            </div>
            {subjectGrades.map((subject, idx) => (
              <div key={subject.name} className="grid grid-cols-12 items-center gap-4 group transition-all duration-300">
                <div className="col-span-6 sm:col-span-8 font-medium text-foreground/80 group-hover:text-primary transition-colors">
                  {subject.name}
                </div>
                <div className="col-span-3 sm:col-span-2">
                  <Input
                    type="number"
                    min="0"
                    max="20"
                    step="0.5"
                    value={subject.classRaw || ""}
                    onChange={(e) => handleScoreChange(idx, "classRaw", e.target.value)}
                    className="h-10 text-center border-primary/10 focus:border-primary hover:border-primary/40 transition-all"
                    placeholder="0"
                  />
                </div>
                <div className="col-span-3 sm:col-span-2">
                  <Input
                    type="number"
                    min="0"
                    max="100"
                    step="0.5"
                    value={subject.examRaw || ""}
                    onChange={(e) => handleScoreChange(idx, "examRaw", e.target.value)}
                    className="h-10 text-center border-accent/20 focus:border-accent hover:border-accent/40 transition-all"
                    placeholder="0"
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-col sm:flex-row gap-4">
        <Button 
          type="submit" 
          className="flex-1 h-14 text-lg font-semibold shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all bg-primary hover:bg-primary/90"
        >
          Generate Performance Report
        </Button>
        <Button 
          type="button" 
          variant="outline" 
          onClick={handleReset}
          className="h-14 px-8 text-muted-foreground hover:text-destructive hover:bg-destructive/5 transition-all"
        >
          <Trash2 className="h-5 w-5 mr-2" />
          Clear All
        </Button>
      </div>
    </form>
  );
}
