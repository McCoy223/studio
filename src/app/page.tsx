"use client";

import React, { useState } from "react";
import GradeForm from "@/components/GradeForm";
import GradeReport from "@/components/GradeReport";
import AIRecommendations from "@/components/AIRecommendations";
import { CalculatedSubject } from "@/lib/grading";
import { GraduationCap, BarChart3, ChevronLeft, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function GradeWisePro() {
  const [assessmentData, setAssessmentData] = useState<{
    studentName: string;
    results: CalculatedSubject[];
  } | null>(null);

  const handleCalculate = (studentName: string, results: CalculatedSubject[]) => {
    setAssessmentData({ studentName, results });
  };

  return (
    <div className="min-h-screen pb-20 selection:bg-accent selection:text-accent-foreground">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-md border-b">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-2 rounded-xl">
              <BarChart3 className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-black tracking-tight text-primary">
              GradeWise<span className="text-accent">Pro</span>
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="text-muted-foreground">
              <Search className="h-5 w-5" />
            </Button>
            <div className="h-8 w-8 rounded-full bg-accent/20 border border-accent/20" />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 pt-12">
        {!assessmentData ? (
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div className="space-y-8 lg:sticky lg:top-24 animate-in fade-in slide-in-from-left-8 duration-700">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent-foreground text-xs font-bold uppercase tracking-widest">
                  <GraduationCap className="h-3 w-3" />
                  Academic Intelligence
                </div>
                <h1 className="text-5xl lg:text-6xl font-black text-primary leading-[1.1]">
                  Transform Data Into <span className="text-accent">Academic Success.</span>
                </h1>
                <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
                  GradeWise Pro offers a sophisticated 50/50 weighting system to precisely calculate final performance and provides AI-powered insights for every student.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-white rounded-2xl shadow-sm border border-primary/5">
                  <div className="text-3xl font-bold text-primary mb-1">50/50</div>
                  <div className="text-xs text-muted-foreground font-medium uppercase tracking-wide">Balanced Weighting</div>
                </div>
                <div className="p-4 bg-white rounded-2xl shadow-sm border border-accent/5">
                  <div className="text-3xl font-bold text-accent mb-1">GPT-4</div>
                  <div className="text-xs text-muted-foreground font-medium uppercase tracking-wide">AI Recommendations</div>
                </div>
              </div>
            </div>

            <div>
              <GradeForm onCalculate={handleCalculate} />
            </div>
          </div>
        ) : (
          <div className="space-y-12 pb-12">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <Button 
                  variant="ghost" 
                  onClick={() => setAssessmentData(null)} 
                  className="mb-4 -ml-2 text-muted-foreground hover:text-primary transition-colors"
                >
                  <ChevronLeft className="h-4 w-4 mr-1" />
                  Back to Data Entry
                </Button>
                <h1 className="text-4xl font-black text-primary tracking-tight">
                  Performance Insight for <span className="text-accent">{assessmentData.studentName}</span>
                </h1>
              </div>
              <div className="flex gap-3">
                <Button onClick={() => window.print()} variant="outline" className="border-primary/20 hover:bg-primary/5">
                  Print Report
                </Button>
                <Button onClick={() => setAssessmentData(null)} variant="default" className="bg-primary">
                  New Assessment
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-7">
                <GradeReport studentName={assessmentData.studentName} results={assessmentData.results} />
              </div>
              <div className="lg:col-span-5 space-y-8">
                <AIRecommendations studentName={assessmentData.studentName} results={assessmentData.results} />
                
                <div className="bg-white rounded-3xl p-8 shadow-xl border border-primary/5 space-y-6">
                  <h3 className="text-xl font-bold text-primary flex items-center gap-2">
                    <BarChart3 className="h-5 w-5" />
                    System Logic
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 shrink-0 bg-primary/10 rounded-xl flex items-center justify-center font-bold text-primary">1</div>
                      <p className="text-sm text-muted-foreground">Classwork is normalized from a base of 20 to a 50% scale.</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 shrink-0 bg-accent/10 rounded-xl flex items-center justify-center font-bold text-accent-foreground">2</div>
                      <p className="text-sm text-muted-foreground">Examination scores are normalized from a base of 100 to a 50% scale.</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 shrink-0 bg-emerald-100 rounded-xl flex items-center justify-center font-bold text-emerald-600">3</div>
                      <p className="text-sm text-muted-foreground">Weighted scores are aggregated into a final subject score out of 100.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Subtle Footer */}
      <footer className="mt-auto py-12 border-t bg-white">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6 opacity-40 grayscale hover:opacity-100 hover:grayscale-0 transition-all">
          <div className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4" />
            <span className="text-sm font-bold tracking-tight">GradeWise Pro v1.0</span>
          </div>
          <p className="text-xs font-medium">© 2024 Academic Excellence Systems. Built for precise educators.</p>
        </div>
      </footer>
    </div>
  );
}
