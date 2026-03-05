"use client";

import React from "react";
import { CalculatedSubject } from "@/lib/grading";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { FileText, Award, TrendingUp, User } from "lucide-react";

interface GradeReportProps {
  studentName: string;
  results: CalculatedSubject[];
}

export default function GradeReport({ studentName, results }: GradeReportProps) {
  const grandTotal = results.reduce((acc, curr) => acc + curr.finalScore, 0);
  const averageScore = grandTotal / results.length;

  const getPerformanceBadge = (score: number) => {
    if (score >= 80) return <Badge className="bg-emerald-500 hover:bg-emerald-600 border-none px-3 py-1">Excellent</Badge>;
    if (score >= 60) return <Badge className="bg-accent hover:bg-accent/90 border-none px-3 py-1">Good</Badge>;
    if (score >= 40) return <Badge variant="secondary" className="px-3 py-1">Fair</Badge>;
    return <Badge variant="destructive" className="px-3 py-1">Needs Improvement</Badge>;
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-700">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-none shadow-lg bg-white">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-primary/10 rounded-full text-primary">
                <User className="h-5 w-5" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Student Name</span>
            </div>
            <h3 className="text-xl font-bold truncate">{studentName}</h3>
          </CardContent>
        </Card>

        <Card className="border-none shadow-lg bg-white">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-accent/10 rounded-full text-accent-foreground">
                <TrendingUp className="h-5 w-5" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Grand Total</span>
            </div>
            <div className="flex items-baseline gap-2">
              <h3 className="text-3xl font-black text-primary">{grandTotal.toFixed(1)}</h3>
              <span className="text-muted-foreground text-sm font-medium">/ 1000</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-lg bg-white">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-emerald-100 rounded-full text-emerald-600">
                <Award className="h-5 w-5" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Final Grade</span>
            </div>
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold">{(averageScore).toFixed(1)}%</h3>
              {getPerformanceBadge(averageScore)}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-none shadow-2xl overflow-hidden">
        <CardHeader className="bg-primary text-primary-foreground py-8">
          <div className="flex items-center gap-3">
            <FileText className="h-7 w-7 opacity-80" />
            <div>
              <CardTitle className="text-2xl font-bold">Comprehensive Assessment Report</CardTitle>
              <CardDescription className="text-primary-foreground/70">Individual subject breakdown with normalized 50/50 weighting.</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-muted/30">
              <TableRow className="border-none">
                <TableHead className="py-4 font-bold text-foreground">Subject</TableHead>
                <TableHead className="py-4 font-bold text-foreground text-center">Class Weighted (50%)</TableHead>
                <TableHead className="py-4 font-bold text-foreground text-center">Exam Weighted (50%)</TableHead>
                <TableHead className="py-4 font-bold text-foreground text-right pr-8">Final (100%)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {results.map((item, idx) => (
                <TableRow key={item.name} className={`hover:bg-primary/5 transition-colors ${idx % 2 === 0 ? 'bg-white' : 'bg-muted/10'}`}>
                  <TableCell className="font-semibold py-4 pl-8">{item.name}</TableCell>
                  <TableCell className="text-center py-4 text-primary font-medium">{item.classWeighted.toFixed(1)}</TableCell>
                  <TableCell className="text-center py-4 text-accent-foreground font-medium">{item.examWeighted.toFixed(1)}</TableCell>
                  <TableCell className="text-right py-4 pr-8 font-black text-foreground">
                    <span className={`inline-block w-12 text-right ${item.finalScore >= 80 ? 'text-emerald-600' : item.finalScore < 50 ? 'text-destructive' : ''}`}>
                      {item.finalScore.toFixed(1)}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
