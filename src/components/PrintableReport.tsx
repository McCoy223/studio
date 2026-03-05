
"use client";

import React from "react";
import { CalculatedSubject, ReportMetadata } from "@/lib/grading";
import Image from "next/image";

interface PrintableReportProps {
  studentName: string;
  results: CalculatedSubject[];
  metadata: ReportMetadata;
}

export default function PrintableReport({ studentName, results, metadata }: PrintableReportProps) {
  const grandTotal = results.reduce((acc, curr) => acc + curr.finalScore, 0);
  const average = results.length > 0 ? grandTotal / results.length : 0;

  return (
    <div className="report-page bg-white text-[#0022a1] font-serif mx-auto shadow-2xl border border-gray-100 print:shadow-none print:border-none relative overflow-hidden">
      {/* Header Section */}
      <div className="text-center relative mb-6 px-6 pt-6">
        <div className="flex justify-between items-center gap-6 mb-4">
          {/* Official Logo - Loaded from public/logo.png */}
          <div className="relative w-32 h-32 flex-shrink-0">
            <Image 
              src="/logo.png" 
              alt="NTBA Logo" 
              width={128}
              height={128}
              className="object-contain"
              priority
              onError={(e) => {
                // Fallback to placeholder if logo is missing
                (e.target as any).src = "https://picsum.photos/seed/school/200/200";
              }}
            />
          </div>
          
          <div className="flex flex-col text-center flex-1">
            <h1 className="text-4xl font-black text-[#0022a1] tracking-tighter leading-none uppercase mb-2">
              New Testament Baptist Academy
            </h1>
            <div className="text-[12px] leading-snug font-bold space-y-0.5 text-gray-800">
              <p>Address: P.O. Box 15783, Kumasi - Ghana</p>
              <p>Location: Afarncho-Bronkrong (Red Park Area)</p>
              <p>Tel: +233 24 127 8727 / +233 24 427 9458</p>
              <div className="mt-3 inline-block bg-[#0022a1] text-[#f9d801] px-6 py-1.5 rounded-full text-[11px] font-black uppercase tracking-widest shadow-sm">
                Motto: God, Our Source of Knowledge
              </div>
            </div>
          </div>

          <div className="w-32 h-32 invisible flex-shrink-0" />
        </div>
        
        {/* Decorative Lines */}
        <div className="h-1.5 bg-[#f9d801] w-full mt-2" />
        <div className="h-0.5 bg-[#0022a1] w-full mt-0.5" />
      </div>

      {/* Title Banner */}
      <div className="bg-[#0022a1] text-[#f9d801] py-2 px-6 rounded-sm text-center mb-8 shadow-sm mx-6">
        <h2 className="text-xl font-black tracking-[0.25em] uppercase italic">Pupil's Terminal Report</h2>
      </div>

      {/* Student Profile Grid */}
      <div className="grid grid-cols-2 gap-x-12 gap-y-4 text-[14px] mb-8 px-8">
        {[
          { label: "NAME OF PUPIL:", value: studentName, isUpper: true, isBold: true },
          { label: "CLASS:", value: metadata.class },
          { label: "ACADEMIC YEAR:", value: `${metadata.academicYearStart} / ${metadata.academicYearEnd}` },
          { label: "TERM:", value: metadata.term },
          { label: "NO. ON ROLL:", value: metadata.noOnRoll },
          { label: "POSITION:", value: metadata.position },
          { label: "CLOSING DATE:", value: metadata.closingDate },
          { label: "NEXT TERM BEGINS:", value: metadata.nextTermBegins },
        ].map((item, i) => (
          <div key={i} className="flex border-b-[2px] border-gray-300 border-dotted pb-1 items-end">
            <span className="font-bold text-[11px] text-[#0022a1]/80 min-w-[120px] uppercase tracking-tight">{item.label}</span>
            <span className={`flex-1 text-center font-bold ${item.isUpper ? 'uppercase' : ''} ${item.isBold ? 'text-lg font-black text-[#0022a1]' : 'text-gray-900'}`}>
              {item.value || "...................."}
            </span>
          </div>
        ))}
      </div>

      {/* Grades Table */}
      <div className="relative mb-8 px-6">
        {/* Background Watermark */}
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.04] pointer-events-none select-none">
           <Image src="/logo.png" alt="watermark" width={450} height={450} className="grayscale" />
        </div>

        <div className="border-[2px] border-[#0022a1] bg-white relative z-10 overflow-hidden rounded-sm shadow-sm">
          <table className="w-full text-center text-[12px] border-collapse">
            <thead>
              <tr className="border-b-[2px] border-[#0022a1] bg-[#0022a1]/5">
                <th rowSpan={2} className="border-r-[2px] border-[#0022a1] p-3 text-left w-[42%] font-black uppercase tracking-wider text-[#0022a1]">SUBJECTS</th>
                <th colSpan={2} className="border-r border-[#0022a1] p-1.5 font-black text-[11px] uppercase text-[#0022a1]">Assessment Scores</th>
                <th rowSpan={2} className="border-r border-[#0022a1] p-1.5 font-black text-[11px] uppercase text-[#0022a1]">Total (100%)</th>
                <th rowSpan={2} className="border-r border-[#0022a1] p-1.5 font-black text-[11px] w-16 uppercase text-[#0022a1]">Pos.</th>
                <th rowSpan={2} className="p-1.5 font-black text-[11px] uppercase text-[#0022a1]">Remarks</th>
              </tr>
              <tr className="border-b-[2px] border-[#0022a1] bg-[#0022a1]/5">
                <th className="border-r border-[#0022a1] p-1.5 font-bold text-[#0022a1] text-[10px]">Class (50%)</th>
                <th className="border-r border-[#0022a1] p-1.5 font-bold text-[#0022a1] text-[10px]">Exam (50%)</th>
              </tr>
            </thead>
            <tbody>
              {results.map((item, idx) => (
                <tr key={idx} className="border-b border-gray-200 last:border-b-0 hover:bg-gray-50/50 transition-colors">
                  <td className="border-r-[2px] border-[#0022a1] p-2.5 text-left font-bold uppercase text-[11px] pl-6 text-gray-800">{item.name}</td>
                  <td className="border-r border-gray-200 p-2 font-semibold text-gray-700">{item.classWeighted.toFixed(0)}</td>
                  <td className="border-r border-gray-200 p-2 font-semibold text-gray-700">{item.examWeighted.toFixed(0)}</td>
                  <td className="border-r border-gray-200 p-2 font-black text-[#0022a1] text-[14px] bg-[#0022a1]/5">{item.finalScore.toFixed(0)}</td>
                  <td className="border-r border-gray-200 p-2 text-gray-300">-</td>
                  <td className="p-2 italic text-[11px] font-bold text-[#0022a1]">
                    {item.finalScore >= 80 ? 'EXCELLENT' : item.finalScore >= 70 ? 'VERY GOOD' : item.finalScore >= 60 ? 'GOOD' : item.finalScore >= 50 ? 'CREDIT' : 'PASS'}
                  </td>
                </tr>
              ))}
              <tr className="bg-[#0022a1] text-[#f9d801] font-black border-t-[2px] border-[#0022a1]">
                <td colSpan={3} className="border-r border-[#f9d801]/30 p-3 text-right tracking-widest pr-8 uppercase text-sm">Grand Total:</td>
                <td className="border-r border-[#f9d801]/30 p-3 text-xl">{grandTotal.toFixed(0)}</td>
                <td colSpan={2} className="p-3 text-[12px] text-right pr-6 italic uppercase">Average: {average.toFixed(1)}%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Behavior & Remarks */}
      <div className="space-y-5 text-[14px] px-8 mb-10">
        <div className="grid grid-cols-2 gap-12">
          <div className="flex border-b-[1.5px] border-gray-300 border-dotted pb-1 items-end">
            <span className="font-bold text-[11px] min-w-[100px] uppercase text-[#0022a1]">ATTENDANCE:</span>
            <span className="flex-1 text-center font-bold text-[#0022a1]">{metadata.attendance || '...'}</span>
            <span className="mx-2 text-gray-400 text-[10px] font-bold">OUT OF</span>
            <span className="flex-1 text-center font-bold text-[#0022a1]">{metadata.attendanceOutOf || '...'}</span>
          </div>
          <div className="flex border-b-[1.5px] border-gray-300 border-dotted pb-1 items-end">
            <span className="font-bold text-[11px] min-w-[120px] uppercase text-[#0022a1]">PROMOTED TO:</span>
            <span className="flex-1 text-center font-black text-[#0022a1] text-lg uppercase">{metadata.promotedTo || 'N/A'}</span>
          </div>
        </div>

        <div className="flex border-b-[1.5px] border-gray-300 border-dotted pb-1 items-end">
          <span className="font-bold text-[11px] min-w-[100px] uppercase text-[#0022a1]">ATTITUDE:</span>
          <span className="flex-1 italic font-bold pl-4 text-gray-800">{metadata.attitude || '......................................................'}</span>
        </div>

        <div className="flex border-b-[1.5px] border-gray-300 border-dotted pb-1 items-end">
          <span className="font-bold text-[11px] min-w-[100px] uppercase text-[#0022a1]">INTEREST:</span>
          <span className="flex-1 italic font-bold pl-4 text-gray-800">{metadata.interest || '......................................................'}</span>
        </div>

        <div className="space-y-4 pt-3">
          <div className="flex border-b-[1.5px] border-gray-300 border-dotted min-h-[50px] items-end">
            <span className="font-bold text-[11px] min-w-[180px] uppercase text-[#0022a1]">CLASS TEACHER'S REMARKS:</span>
            <span className="flex-1 italic text-[13px] font-bold pb-1 leading-tight text-gray-800">{metadata.classTeacherRemarks}</span>
          </div>

          <div className="flex border-b-[1.5px] border-gray-300 border-dotted min-h-[50px] items-end">
            <span className="font-bold text-[11px] min-w-[180px] uppercase text-[#0022a1]">HEAD TEACHER'S REMARKS:</span>
            <span className="flex-1 italic text-[13px] font-bold pb-1 leading-tight text-gray-800">{metadata.headTeacherRemarks}</span>
          </div>
        </div>
      </div>

      {/* Validation Section */}
      <div className="mt-auto pt-4 pb-16 flex justify-between px-16 text-[12px] font-black text-[#0022a1]">
        <div className="text-center w-[220px]">
          <div className="w-full h-12 border-b-[2px] border-gray-400 mb-2" />
          <div className="border-t-[2.5px] border-[#0022a1] pt-1.5 uppercase tracking-tighter">Class Teacher</div>
        </div>
        <div className="text-center w-[280px]">
          <div className="w-full h-16 relative flex items-center justify-center">
            {/* Stamp Placeholder */}
            <div className="absolute w-24 h-24 border-[3px] border-[#0022a1]/10 rounded-full flex items-center justify-center rotate-12 opacity-15">
              <span className="text-[10px] text-center leading-none uppercase font-black">Official School Stamp</span>
            </div>
          </div>
          <div className="border-t-[2.5px] border-[#0022a1] pt-1.5 uppercase tracking-tighter">Head Teacher & Stamp</div>
        </div>
      </div>
      
      {/* Footer Branding */}
      <div className="absolute bottom-4 right-8 opacity-20 text-[8px] font-bold uppercase tracking-widest text-[#0022a1]">
        Generated by GradeWise Pro NTBA System
      </div>
    </div>
  );
}
