"use client";

import React from "react";
import { CalculatedSubject, ReportMetadata } from "@/lib/grading";

interface PrintableReportProps {
  studentName: string;
  results: CalculatedSubject[];
  metadata: ReportMetadata;
}

export default function PrintableReport({ studentName, results, metadata }: PrintableReportProps) {
  const grandTotal = results.reduce((acc, curr) => acc + curr.finalScore, 0);

  return (
    <div className="report-page bg-white text-[#1a365d] font-serif mx-auto shadow-2xl border border-gray-100 print:shadow-none print:border-none">
      {/* Header Section */}
      <div className="text-center relative mb-8">
        <div className="flex justify-center items-center gap-8 mb-4">
          {/* Official Logo Placeholder */}
          <div className="w-24 h-24 rounded-full border-[3px] border-[#d32f2f] flex items-center justify-center p-2 bg-white">
            <svg viewBox="0 0 24 24" className="w-16 h-16 text-[#1a365d]" fill="currentColor">
              <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zM3.89 9.5l8.11 4.42 8.11-4.42-8.11-4.42L3.89 9.5z" />
            </svg>
          </div>
          <div className="flex flex-col text-left">
            <h1 className="text-4xl font-black text-[#d32f2f] tracking-tighter leading-none uppercase mb-2">
              New Testament Baptist Academy
            </h1>
            <div className="text-[12px] leading-tight font-bold space-y-1 text-gray-700">
              <p>Address: P.O. Box 15783, Kumasi - Ghana</p>
              <p>Location: Afarncho-Bronkrong (Red Park Area)</p>
              <p>Tel: +233 24 127 8727 / +233 24 427 9458</p>
              <p className="text-[#d32f2f] italic">Motto: Knowledge in the light of God</p>
            </div>
          </div>
        </div>
        <div className="h-1 bg-[#d32f2f] w-full" />
        <div className="h-0.5 bg-[#1a365d] w-full mt-0.5" />
      </div>

      {/* Title Banner */}
      <div className="bg-[#1a365d] text-white py-2 px-6 rounded-md text-center mb-8 shadow-sm">
        <h2 className="text-xl font-black tracking-[0.3em] uppercase">Pupil's Terminal Report</h2>
      </div>

      {/* Student Profile Grid */}
      <div className="grid grid-cols-2 gap-x-12 gap-y-4 text-[14px] mb-10 px-4">
        {[
          { label: "NAME OF PUPIL:", value: studentName, isUpper: true, isBold: true },
          { label: "CLASS:", value: metadata.class },
          { label: "ACADEMIC YEAR:", value: `20${metadata.academicYearStart} / 20${metadata.academicYearEnd}` },
          { label: "TERM:", value: metadata.term },
          { label: "NO. ON ROLL:", value: metadata.noOnRoll },
          { label: "POSITION:", value: metadata.position },
          { label: "CLOSING DATE:", value: metadata.closingDate },
          { label: "NEXT TERM BEGINS:", value: metadata.nextTermBegins },
        ].map((item, i) => (
          <div key={i} className="flex border-b-[1.5px] border-gray-400 border-dotted pb-1 items-end">
            <span className="font-bold text-[11px] text-gray-600 min-w-[120px]">{item.label}</span>
            <span className={`flex-1 text-center ${item.isUpper ? 'uppercase' : ''} ${item.isBold ? 'font-black text-lg' : 'font-bold'}`}>
              {item.value}
            </span>
          </div>
        ))}
      </div>

      {/* Grades Table */}
      <div className="relative mb-10 px-2">
        {/* Large Faded Watermark */}
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none select-none">
           <svg viewBox="0 0 24 24" className="w-[120mm] h-[120mm]" fill="currentColor">
              <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zM3.89 9.5l8.11 4.42 8.11-4.42-8.11-4.42L3.89 9.5z" />
            </svg>
        </div>

        <div className="border-[2px] border-[#1a365d] bg-white relative z-10">
          <table className="w-full text-center text-[12px] border-collapse">
            <thead>
              <tr className="border-b-[2px] border-[#1a365d] bg-gray-50/50">
                <th rowSpan={2} className="border-r-[2px] border-[#1a365d] p-3 text-left w-[40%] font-black uppercase tracking-wider">SUBJECTS</th>
                <th className="border-r border-[#1a365d] p-1 font-black text-[10px]">CLASS SCORE</th>
                <th className="border-r border-[#1a365d] p-1 font-black text-[10px]">EXAM SCORE</th>
                <th className="border-r border-[#1a365d] p-1 font-black text-[10px]">TOTAL SCORE</th>
                <th rowSpan={2} className="border-r border-[#1a365d] p-2 font-black text-[10px] w-24">POSITION IN SUBJECT</th>
                <th rowSpan={2} className="p-2 font-black text-[10px]">REMARKS</th>
              </tr>
              <tr className="border-b-[2px] border-[#1a365d] bg-gray-50/50">
                <th className="border-r border-[#1a365d] p-1.5 font-bold text-blue-800">50%</th>
                <th className="border-r border-[#1a365d] p-1.5 font-bold text-blue-800">50%</th>
                <th className="border-r border-[#1a365d] p-1.5 font-bold text-red-700">100%</th>
              </tr>
            </thead>
            <tbody>
              {results.map((item, idx) => (
                <tr key={idx} className="border-b border-[#1a365d] hover:bg-gray-50/30 transition-colors">
                  <td className="border-r-[2px] border-[#1a365d] p-2.5 text-left font-bold uppercase text-[11px] pl-4">{item.name}</td>
                  <td className="border-r border-[#1a365d] p-2 font-medium">{item.classWeighted.toFixed(0)}</td>
                  <td className="border-r border-[#1a365d] p-2 font-medium">{item.examWeighted.toFixed(0)}</td>
                  <td className="border-r border-[#1a365d] p-2 font-black text-[#1a365d] text-[14px] bg-blue-50/20">{item.finalScore.toFixed(0)}</td>
                  <td className="border-r border-[#1a365d] p-2 text-gray-400">-</td>
                  <td className="p-2 italic text-[11px] font-medium">
                    {item.finalScore >= 80 ? 'Excellent' : item.finalScore >= 70 ? 'Very Good' : item.finalScore >= 60 ? 'Good' : item.finalScore >= 50 ? 'Credit' : 'Pass'}
                  </td>
                </tr>
              ))}
              <tr className="bg-[#1a365d] text-white font-black">
                <td colSpan={3} className="border-r border-white p-3 text-right tracking-[0.2em] pr-6">GRAND TOTAL:</td>
                <td className="border-r border-white p-3 text-xl">{grandTotal.toFixed(0)}</td>
                <td className="border-r border-white p-3"></td>
                <td className="p-3"></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Behavior & Remarks */}
      <div className="space-y-5 text-[14px] px-4 mb-16">
        <div className="grid grid-cols-2 gap-10">
          <div className="flex border-b border-gray-400 border-dotted pb-1 items-end">
            <span className="font-bold text-[11px] min-w-[100px]">ATTENDANCE:</span>
            <span className="flex-1 text-center font-bold">{metadata.attendance}</span>
            <span className="mx-2 text-gray-400 text-[10px]">OUT OF</span>
            <span className="flex-1 text-center font-bold">{metadata.attendanceOutOf}</span>
          </div>
          <div className="flex border-b border-gray-400 border-dotted pb-1 items-end">
            <span className="font-bold text-[11px] min-w-[120px]">PROMOTED TO:</span>
            <span className="flex-1 text-center font-bold text-red-700">{metadata.promotedTo || 'N/A'}</span>
          </div>
        </div>

        <div className="flex border-b border-gray-400 border-dotted pb-1 items-end">
          <span className="font-bold text-[11px] min-w-[100px]">ATTITUDE:</span>
          <span className="flex-1 italic font-medium pl-4">{metadata.attitude}</span>
        </div>

        <div className="flex border-b border-gray-400 border-dotted pb-1 items-end">
          <span className="font-bold text-[11px] min-w-[100px]">INTEREST:</span>
          <span className="flex-1 italic font-medium pl-4">{metadata.interest}</span>
        </div>

        <div className="space-y-2 pt-4">
          <div className="flex border-b border-gray-400 border-dotted min-h-[45px] items-end">
            <span className="font-bold text-[11px] min-w-[180px]">CLASS TEACHER'S REMARKS:</span>
            <span className="flex-1 italic text-sm font-medium pb-1">{metadata.classTeacherRemarks}</span>
          </div>

          <div className="flex border-b border-gray-400 border-dotted min-h-[45px] items-end">
            <span className="font-bold text-[11px] min-w-[180px]">HEAD TEACHER'S REMARKS:</span>
            <span className="flex-1 italic text-sm font-medium pb-1">{metadata.headTeacherRemarks}</span>
          </div>
        </div>
      </div>

      {/* Validation Section */}
      <div className="mt-auto pt-16 flex justify-between px-12 text-[12px] font-bold text-[#1a365d]">
        <div className="text-center w-[220px]">
          <div className="w-full h-12 border-b border-gray-400 mb-2 italic text-gray-300 font-normal">Signature</div>
          <div className="border-t-2 border-[#1a365d] pt-2 uppercase tracking-tighter">Class Teacher's Signature</div>
        </div>
        <div className="text-center w-[280px]">
          <div className="w-full h-16 relative flex items-center justify-center">
            {/* Stamp Placeholder */}
            <div className="absolute w-24 h-24 border-2 border-[#1a365d]/20 rounded-full flex items-center justify-center rotate-12 opacity-30 select-none pointer-events-none">
              <span className="text-[10px] text-center leading-none">OFFICIAL SCHOOL STAMP</span>
            </div>
          </div>
          <div className="border-t-2 border-[#1a365d] pt-2 uppercase tracking-tighter">Head Teacher's Signature & Stamp</div>
        </div>
      </div>
    </div>
  );
}