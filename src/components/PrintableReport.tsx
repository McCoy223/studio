
"use client";

import React from "react";
import { CalculatedSubject, ReportMetadata } from "@/lib/grading";
import { cn } from "@/lib/utils";

interface PrintableReportProps {
  studentName: string;
  results: CalculatedSubject[];
  metadata: ReportMetadata;
  logoUrl?: string;
}

export default function PrintableReport({ studentName, results, metadata, logoUrl }: PrintableReportProps) {
  const grandTotal = results.reduce((acc, curr) => acc + curr.finalScore, 0);

  // NTBA OFFICIAL TEMPLATE (DEFAULT)
  const NTBAOfficial = () => (
    <div className="report-page bg-white p-2 print:p-0">
      <div className="border-[6px] border-[#0022a1] p-8 min-h-[1080px] flex flex-col relative overflow-hidden font-sans bg-white">
        {/* Header Section */}
        <div className="flex justify-between items-start mb-4">
          <div className="relative w-36 h-36 flex-shrink-0 flex items-center justify-center">
            {logoUrl && <img src={logoUrl} alt="Logo" className="max-w-full max-h-full object-contain" />}
          </div>
          <div className="flex-1 text-center pt-2">
            <h1 className="text-[42px] font-black text-red-600 tracking-tighter uppercase leading-none mb-3">
              New Testament Baptist Academy
            </h1>
            <div className="text-[16px] font-bold text-[#0022a1] space-y-1 leading-tight">
              <p>Address: P.O. Box 15783</p>
              <p>Location: Afarncho-Bronkrong (Red Park Area)</p>
              <p>Tel: +233 24 127 8727 / +233 24 427 9458</p>
              <p className="mt-4 text-[14px] italic font-black uppercase tracking-[0.15em] text-yellow-500">
                "God, Our Source Of Knowledge"
              </p>
            </div>
          </div>
          <div className="w-36 h-36 invisible" />
        </div>
        <div className="h-[3px] bg-red-600 w-full mb-6" />
        <div className="bg-[#0022a1] text-white py-4 rounded-[40px] text-center mb-10 mx-16 border-2 border-[#0022a1]">
          <h2 className="text-[26px] font-black tracking-[0.25em] uppercase italic">Pupil's Terminal Report</h2>
        </div>
        {/* Metadata */}
        <div className="space-y-5 text-[16px] px-8 mb-10 text-[#0022a1]">
          <div className="flex items-end gap-2">
            <span className="font-bold whitespace-nowrap">NAME:</span>
            <div className="flex-1 border-b-[2px] border-[#0022a1] border-dotted h-7 font-black px-4 uppercase text-xl">
              {studentName}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-x-20">
            <div className="flex items-end gap-2">
              <span className="font-bold whitespace-nowrap">ACADEMIC YEAR:</span>
              <div className="flex-1 border-b-[2px] border-[#0022a1] border-dotted h-7 font-black px-2 text-center text-lg">
                20 <span className="underline decoration-2">{metadata.academicYearStart.slice(-2)}</span> / 20 <span className="underline decoration-2">{metadata.academicYearEnd.slice(-2)}</span>
              </div>
            </div>
            <div className="flex items-end gap-2">
              <span className="font-bold whitespace-nowrap">CLASS:</span>
              <div className="flex-1 border-b-[2px] border-[#0022a1] border-dotted h-7 font-black px-2 text-center uppercase text-lg">
                {metadata.class}
              </div>
            </div>
          </div>
          {/* ... other metadata fields (Term, Roll, etc.) ... */}
          <div className="grid grid-cols-2 gap-x-20">
            <div className="flex items-end gap-2">
              <span className="font-bold whitespace-nowrap">TERM:</span>
              <div className="flex-1 border-b-[2px] border-[#0022a1] border-dotted h-7 font-black px-2 text-center uppercase text-lg">
                {metadata.term}
              </div>
            </div>
            <div className="flex items-end gap-2">
              <span className="font-bold whitespace-nowrap">NO. ON ROLL:</span>
              <div className="flex-1 border-b-[2px] border-[#0022a1] border-dotted h-7 font-black px-2 text-center text-lg">
                {metadata.noOnRoll}
              </div>
            </div>
          </div>
        </div>
        {/* Table */}
        <table className="w-full border-collapse border-[3px] border-[#0022a1] text-[14px] relative z-10 bg-white/60">
          <thead>
            <tr className="bg-[#0022a1]/5">
              <th className="border-[2px] border-[#0022a1] p-4 text-left font-black uppercase text-[#0022a1]">SUBJECT</th>
              <th className="border-[2px] border-[#0022a1] p-1 text-center text-[#0022a1]">50% CLASS</th>
              <th className="border-[2px] border-[#0022a1] p-1 text-center text-[#0022a1]">50% EXAM</th>
              <th className="border-[2px] border-[#0022a1] p-1 text-center text-[#0022a1]">TOTAL</th>
              <th className="border-[2px] border-[#0022a1] p-1 text-center text-[#0022a1] text-[10px]">REMARKS</th>
            </tr>
          </thead>
          <tbody>
            {results.map((item, idx) => (
              <tr key={idx} className="h-10">
                <td className="border-[2px] border-[#0022a1] px-5 font-black text-[#0022a1] text-[13px] uppercase">{item.name}</td>
                <td className="border-[2px] border-[#0022a1] text-center font-bold text-[#0022a1]">{item.classWeighted.toFixed(0)}</td>
                <td className="border-[2px] border-[#0022a1] text-center font-bold text-[#0022a1]">{item.examWeighted.toFixed(0)}</td>
                <td className="border-[2px] border-[#0022a1] text-center font-black text-[#0022a1] bg-[#0022a1]/5">{item.finalScore.toFixed(0)}</td>
                <td className="border-[2px] border-[#0022a1] text-center italic text-[11px] font-black text-[#0022a1] uppercase">
                  {item.finalScore >= 80 ? 'EXCELLENT' : item.finalScore >= 50 ? 'PASS' : 'FAIL'}
                </td>
              </tr>
            ))}
            <tr className="bg-[#0022a1]/10">
              <td colSpan={3} className="border-[2px] border-[#0022a1] text-right pr-10 font-black text-[#0022a1] uppercase">GRAND TOTAL:</td>
              <td className="border-[2px] border-[#0022a1] text-center font-black text-lg text-[#0022a1]">{grandTotal.toFixed(0)}</td>
              <td className="border-[2px] border-[#0022a1]"></td>
            </tr>
          </tbody>
        </table>
        {/* Signature */}
        <div className="mt-auto grid grid-cols-2 gap-32 px-10 pb-12">
          <div className="text-center">
            <div className="border-b-[2.5px] border-[#0022a1] h-14 mb-4"></div>
            <p className="text-[14px] font-black uppercase text-[#0022a1]">Class Teacher</p>
          </div>
          <div className="text-center">
            <div className="border-b-[2.5px] border-[#0022a1] h-14 mb-4"></div>
            <p className="text-[14px] font-black uppercase text-[#0022a1]">Head Teacher</p>
          </div>
        </div>
      </div>
    </div>
  );

  // CLASSIC PROFESSIONAL TEMPLATE
  const ClassicProfessional = () => (
    <div className="report-page bg-white p-2 print:p-0 font-serif">
      <div className="border-2 border-black p-12 min-h-[1080px] flex flex-col bg-white">
        <div className="text-center mb-8">
          {logoUrl && <img src={logoUrl} alt="Logo" className="w-24 h-24 mx-auto mb-4" />}
          <h1 className="text-4xl font-bold uppercase mb-2">Academic Assessment Report</h1>
          <p className="text-xl uppercase tracking-widest border-y py-2">Terminal Record</p>
        </div>
        <div className="grid grid-cols-2 gap-8 mb-10 text-sm">
          <div className="space-y-2">
            <p><strong>Student:</strong> {studentName}</p>
            <p><strong>Academic Year:</strong> {metadata.academicYearStart}/{metadata.academicYearEnd}</p>
          </div>
          <div className="space-y-2 text-right">
            <p><strong>Class:</strong> {metadata.class}</p>
            <p><strong>Term:</strong> {metadata.term}</p>
          </div>
        </div>
        <table className="w-full border-collapse border border-black mb-8">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-black p-3 text-left">Subject</th>
              <th className="border border-black p-3 text-center">Class (50%)</th>
              <th className="border border-black p-3 text-center">Exam (50%)</th>
              <th className="border border-black p-3 text-center font-bold">Total (100%)</th>
            </tr>
          </thead>
          <tbody>
            {results.map((item, idx) => (
              <tr key={idx}>
                <td className="border border-black p-3 font-medium">{item.name}</td>
                <td className="border border-black p-3 text-center">{item.classWeighted.toFixed(1)}</td>
                <td className="border border-black p-3 text-center">{item.examWeighted.toFixed(1)}</td>
                <td className="border border-black p-3 text-center font-bold">{item.finalScore.toFixed(0)}</td>
              </tr>
            ))}
            <tr className="bg-gray-50">
              <td colSpan={3} className="border border-black p-3 text-right font-bold">AGGREGATE SCORE</td>
              <td className="border border-black p-3 text-center font-black text-xl">{grandTotal.toFixed(0)}</td>
            </tr>
          </tbody>
        </table>
        <div className="mt-12 space-y-4">
          <p className="border-b border-black pb-1"><strong>Teacher's Remarks:</strong> {metadata.classTeacherRemarks}</p>
          <div className="grid grid-cols-2 gap-12 pt-12">
            <div className="border-t border-black text-center pt-2">Class Master</div>
            <div className="border-t border-black text-center pt-2">Principal</div>
          </div>
        </div>
      </div>
    </div>
  );

  // MODERN MINIMALIST TEMPLATE
  const ModernMinimalist = () => (
    <div className="report-page bg-slate-50 p-2 print:p-0 print:bg-white font-sans">
      <div className="bg-white rounded-3xl shadow-2xl p-10 min-h-[1080px] flex flex-col border border-slate-100 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -mr-32 -mt-32" />
        <div className="flex justify-between items-center mb-12 relative z-10">
          <div>
            <h1 className="text-3xl font-black text-primary mb-1">Student Performance</h1>
            <p className="text-slate-400 font-medium tracking-tight">Academic Achievement Report Card</p>
          </div>
          {logoUrl ? <img src={logoUrl} alt="Logo" className="w-20 h-20 rounded-2xl" /> : <div className="w-20 h-20 bg-slate-100 rounded-2xl" />}
        </div>
        <div className="grid grid-cols-3 gap-6 mb-12 relative z-10">
          <div className="bg-slate-50 p-6 rounded-2xl">
            <p className="text-[10px] font-bold uppercase text-slate-400 mb-1">Full Name</p>
            <p className="font-bold text-slate-800">{studentName}</p>
          </div>
          <div className="bg-slate-50 p-6 rounded-2xl">
            <p className="text-[10px] font-bold uppercase text-slate-400 mb-1">Grade Level</p>
            <p className="font-bold text-slate-800">{metadata.class}</p>
          </div>
          <div className="bg-slate-50 p-6 rounded-2xl">
            <p className="text-[10px] font-bold uppercase text-slate-400 mb-1">Grand Total</p>
            <p className="font-black text-primary text-xl">{grandTotal.toFixed(0)}</p>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm mb-10 overflow-hidden relative z-10">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase">Subject</th>
                <th className="px-6 py-4 text-center text-xs font-bold text-slate-400 uppercase">Weighted (50/50)</th>
                <th className="px-6 py-4 text-right text-xs font-bold text-slate-400 uppercase">Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {results.map((item, idx) => (
                <tr key={idx} className="hover:bg-slate-50/50">
                  <td className="px-6 py-4 text-sm font-bold text-slate-700">{item.name}</td>
                  <td className="px-6 py-4 text-center text-xs text-slate-400">{item.classWeighted.toFixed(0)} + {item.examWeighted.toFixed(0)}</td>
                  <td className="px-6 py-4 text-right">
                    <span className={cn(
                      "inline-flex items-center px-3 py-1 rounded-full text-xs font-bold",
                      item.finalScore >= 80 ? "bg-emerald-50 text-emerald-600" : "bg-slate-100 text-slate-600"
                    )}>
                      {item.finalScore.toFixed(0)}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-auto grid grid-cols-2 gap-12 pt-10">
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase text-slate-400">Teacher Remarks</h3>
            <p className="text-sm text-slate-600 leading-relaxed italic">"{metadata.classTeacherRemarks || "Outstanding effort this term. Keep up the momentum."}"</p>
          </div>
          <div className="flex flex-col items-center justify-center p-8 bg-slate-50 rounded-3xl border border-dashed border-slate-200">
             <div className="w-full h-px bg-slate-300 mb-4" />
             <p className="text-[10px] font-bold uppercase text-slate-400">Principal's Signature</p>
          </div>
        </div>
      </div>
    </div>
  );

  switch (metadata.template) {
    case "classic-academic":
      return <ClassicProfessional />;
    case "modern-minimalist":
      return <ModernMinimalist />;
    default:
      return <NTBAOfficial />;
  }
}
