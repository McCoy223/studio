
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
    <div className="report-page bg-white text-[#0022a1] font-serif mx-auto shadow-2xl border border-gray-100 print:shadow-none print:border-none relative">
      {/* Header Section */}
      <div className="text-center relative mb-6 px-4 pt-4">
        <div className="flex justify-between items-center gap-4 mb-4">
          {/* Official Logo - Expected at public/logo.png */}
          <div className="relative w-32 h-32 flex-shrink-0">
            <Image 
              src="/logo.png" 
              alt="NTBA Logo" 
              width={128}
              height={128}
              className="object-contain"
              priority
              onError={(e) => {
                // Fallback if logo.png is missing from public/
                (e.target as any).src = "https://picsum.photos/seed/school/200/200";
              }}
            />
          </div>
          
          <div className="flex flex-col text-center flex-1">
            <h1 className="text-3xl font-black text-[#0022a1] tracking-tight leading-tight uppercase mb-1">
              New Testament Baptist Academy
            </h1>
            <div className="text-[11px] leading-tight font-bold space-y-0.5 text-gray-800">
              <p>Address: P.O. Box 15783, Kumasi - Ghana</p>
              <p>Location: Afarncho-Bronkrong (Red Park Area)</p>
              <p>Tel: +233 24 127 8727 / +233 24 427 9458</p>
              <div className="mt-2 inline-block bg-[#0022a1] text-[#f9d801] px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-wider">
                Motto: God, Our Source of Knowledge
              </div>
            </div>
          </div>

          <div className="w-32 h-32 invisible flex-shrink-0" />
        </div>
        <div className="h-1.5 bg-[#f9d801] w-full" />
        <div className="h-0.5 bg-[#0022a1] w-full mt-0.5" />
      </div>

      {/* Title Banner */}
      <div className="bg-[#0022a1] text-[#f9d801] py-1.5 px-6 rounded-sm text-center mb-6 shadow-sm mx-4">
        <h2 className="text-lg font-black tracking-[0.2em] uppercase italic">Pupil's Terminal Report</h2>
      </div>

      {/* Student Profile Grid */}
      <div className="grid grid-cols-2 gap-x-10 gap-y-3 text-[13px] mb-6 px-6">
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
          <div key={i} className="flex border-b-[1.5px] border-gray-300 border-dotted pb-0.5 items-end">
            <span className="font-bold text-[10px] text-gray-600 min-w-[110px] uppercase">{item.label}</span>
            <span className={`flex-1 text-center font-bold ${item.isUpper ? 'uppercase' : ''} ${item.isBold ? 'text-base font-black text-blue-900' : ''}`}>
              {item.value}
            </span>
          </div>
        ))}
      </div>

      {/* Grades Table */}
      <div className="relative mb-6 px-4">
        {/* Watermark Fallback using opacity */}
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none select-none">
           <Image src="/logo.png" alt="watermark" width={400} height={400} className="grayscale" />
        </div>

        <div className="border-[1.5px] border-[#0022a1] bg-white relative z-10 overflow-hidden rounded-sm">
          <table className="w-full text-center text-[11px] border-collapse">
            <thead>
              <tr className="border-b-[1.5px] border-[#0022a1] bg-[#0022a1]/5">
                <th rowSpan={2} className="border-r-[1.5px] border-[#0022a1] p-2 text-left w-[40%] font-black uppercase tracking-wider">SUBJECTS</th>
                <th colSpan={2} className="border-r border-[#0022a1] p-1 font-black text-[10px] uppercase">Assessment Scores</th>
                <th rowSpan={2} className="border-r border-[#0022a1] p-1 font-black text-[10px] uppercase">Total (100%)</th>
                <th rowSpan={2} className="border-r border-[#0022a1] p-1 font-black text-[10px] w-20 uppercase">Pos.</th>
                <th rowSpan={2} className="p-1 font-black text-[10px] uppercase">Remarks</th>
              </tr>
              <tr className="border-b-[1.5px] border-[#0022a1] bg-[#0022a1]/5">
                <th className="border-r border-[#0022a1] p-1 font-bold text-[#0022a1]">Class (50%)</th>
                <th className="border-r border-[#0022a1] p-1 font-bold text-[#0022a1]">Exam (50%)</th>
              </tr>
            </thead>
            <tbody>
              {results.map((item, idx) => (
                <tr key={idx} className="border-b border-gray-200 last:border-b-0 hover:bg-gray-50/50 transition-colors">
                  <td className="border-r-[1.5px] border-[#0022a1] p-2 text-left font-bold uppercase text-[10px] pl-4">{item.name}</td>
                  <td className="border-r border-gray-200 p-1.5 font-medium">{item.classWeighted.toFixed(0)}</td>
                  <td className="border-r border-gray-200 p-1.5 font-medium">{item.examWeighted.toFixed(0)}</td>
                  <td className="border-r border-gray-200 p-1.5 font-black text-[#0022a1] text-[13px] bg-[#0022a1]/5">{item.finalScore.toFixed(0)}</td>
                  <td className="border-r border-gray-200 p-1.5 text-gray-400">-</td>
                  <td className="p-1.5 italic text-[10px] font-medium">
                    {item.finalScore >= 80 ? 'Excellent' : item.finalScore >= 70 ? 'Very Good' : item.finalScore >= 60 ? 'Good' : item.finalScore >= 50 ? 'Credit' : 'Pass'}
                  </td>
                </tr>
              ))}
              <tr className="bg-[#0022a1] text-[#f9d801] font-black border-t-[1.5px] border-[#0022a1]">
                <td colSpan={3} className="border-r border-[#f9d801]/30 p-2 text-right tracking-widest pr-6 uppercase">Grand Total:</td>
                <td className="border-r border-[#f9d801]/30 p-2 text-lg">{grandTotal.toFixed(0)}</td>
                <td colSpan={2} className="p-2 text-[10px] text-right pr-4 italic uppercase">Average: {average.toFixed(1)}%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Behavior & Remarks */}
      <div className="space-y-4 text-[13px] px-6 mb-8">
        <div className="grid grid-cols-2 gap-8">
          <div className="flex border-b border-gray-300 border-dotted pb-0.5 items-end">
            <span className="font-bold text-[10px] min-w-[90px] uppercase">ATTENDANCE:</span>
            <span className="flex-1 text-center font-bold">{metadata.attendance}</span>
            <span className="mx-2 text-gray-400 text-[9px] font-bold">OUT OF</span>
            <span className="flex-1 text-center font-bold">{metadata.attendanceOutOf}</span>
          </div>
          <div className="flex border-b border-gray-300 border-dotted pb-0.5 items-end">
            <span className="font-bold text-[10px] min-w-[110px] uppercase">PROMOTED TO:</span>
            <span className="flex-1 text-center font-black text-blue-900">{metadata.promotedTo || 'N/A'}</span>
          </div>
        </div>

        <div className="flex border-b border-gray-300 border-dotted pb-0.5 items-end">
          <span className="font-bold text-[10px] min-w-[90px] uppercase">ATTITUDE:</span>
          <span className="flex-1 italic font-medium pl-4">{metadata.attitude}</span>
        </div>

        <div className="flex border-b border-gray-300 border-dotted pb-0.5 items-end">
          <span className="font-bold text-[10px] min-w-[90px] uppercase">INTEREST:</span>
          <span className="flex-1 italic font-medium pl-4">{metadata.interest}</span>
        </div>

        <div className="space-y-3 pt-2">
          <div className="flex border-b border-gray-300 border-dotted min-h-[40px] items-end">
            <span className="font-bold text-[10px] min-w-[160px] uppercase">CLASS TEACHER'S REMARKS:</span>
            <span className="flex-1 italic text-[12px] font-medium pb-0.5 leading-tight">{metadata.classTeacherRemarks}</span>
          </div>

          <div className="flex border-b border-gray-300 border-dotted min-h-[40px] items-end">
            <span className="font-bold text-[10px] min-w-[160px] uppercase">HEAD TEACHER'S REMARKS:</span>
            <span className="flex-1 italic text-[12px] font-medium pb-0.5 leading-tight">{metadata.headTeacherRemarks}</span>
          </div>
        </div>
      </div>

      {/* Validation Section */}
      <div className="mt-auto pt-4 pb-12 flex justify-between px-10 text-[11px] font-bold text-[#0022a1]">
        <div className="text-center w-[200px]">
          <div className="w-full h-10 border-b border-gray-400 mb-1.5" />
          <div className="border-t-[1.5px] border-[#0022a1] pt-1 uppercase tracking-tighter">Class Teacher</div>
        </div>
        <div className="text-center w-[250px]">
          <div className="w-full h-12 relative flex items-center justify-center">
            {/* Stamp Placeholder */}
            <div className="absolute w-20 h-20 border-2 border-[#0022a1]/10 rounded-full flex items-center justify-center rotate-12 opacity-20">
              <span className="text-[8px] text-center leading-none uppercase font-black">Official School Stamp</span>
            </div>
          </div>
          <div className="border-t-[1.5px] border-[#0022a1] pt-1 uppercase tracking-tighter">Head Teacher & Stamp</div>
        </div>
      </div>
    </div>
  );
}
