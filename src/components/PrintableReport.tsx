"use client";

import React from "react";
import { CalculatedSubject, ReportMetadata } from "@/lib/grading";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

interface PrintableReportProps {
  studentName: string;
  results: CalculatedSubject[];
  metadata: ReportMetadata;
}

export default function PrintableReport({ studentName, results, metadata }: PrintableReportProps) {
  const grandTotal = results.reduce((acc, curr) => acc + curr.finalScore, 0);

  return (
    <div className="bg-white p-[10mm] text-[#1a365d] font-serif max-w-[210mm] mx-auto min-h-[297mm] shadow-sm border border-gray-200 print:shadow-none print:border-none print:p-0">
      {/* Header */}
      <div className="text-center relative mb-6">
        <div className="flex justify-center items-center gap-6 mb-2">
          {/* Mock Logo Placeholder */}
          <div className="w-20 h-20 rounded-full border-2 border-[#d32f2f] flex items-center justify-center p-2">
            <svg viewBox="0 0 24 24" className="w-12 h-12 text-[#1a365d]" fill="currentColor">
              <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zM3.89 9.5l8.11 4.42 8.11-4.42-8.11-4.42L3.89 9.5z" />
            </svg>
          </div>
          <div className="flex flex-col">
            <h1 className="text-3xl font-black text-[#d32f2f] tracking-tight leading-none uppercase mb-1">
              New Testament Baptist Academy
            </h1>
            <div className="text-[11px] leading-tight font-bold space-y-0.5">
              <p>Address: P.O. Box 15783</p>
              <p>Location: Afarncho-Bronkrong (Red Park)</p>
              <p>Tel: +233 24 127 8727 / +233 24 427 9458</p>
            </div>
          </div>
        </div>
        <hr className="border-t-2 border-[#d32f2f] mt-4" />
      </div>

      {/* Terminal Report Box */}
      <div className="bg-[#1a365d] text-white py-1.5 px-4 rounded-md text-center mb-6">
        <h2 className="text-lg font-bold tracking-[0.2em] uppercase">Pupil's Terminal Report</h2>
      </div>

      {/* Student Info Grid */}
      <div className="grid grid-cols-2 gap-x-12 gap-y-3 text-[13px] mb-8 px-2">
        <div className="flex border-b border-gray-400 border-dotted pb-0.5">
          <span className="font-bold min-w-[100px]">Name:</span>
          <span className="flex-1 uppercase font-bold text-center">{studentName}</span>
        </div>
        <div className="flex border-b border-gray-400 border-dotted pb-0.5">
          <span className="font-bold min-w-[100px]">Class:</span>
          <span className="flex-1 text-center">{metadata.class}</span>
        </div>
        <div className="flex border-b border-gray-400 border-dotted pb-0.5">
          <span className="font-bold min-w-[100px]">Academic Year:</span>
          <span className="flex-1 text-center">20{metadata.academicYearStart} / 20{metadata.academicYearEnd}</span>
        </div>
        <div className="flex border-b border-gray-400 border-dotted pb-0.5">
          <span className="font-bold min-w-[100px]">No. on Roll:</span>
          <span className="flex-1 text-center">{metadata.noOnRoll}</span>
        </div>
        <div className="flex border-b border-gray-400 border-dotted pb-0.5">
          <span className="font-bold min-w-[100px]">Term:</span>
          <span className="flex-1 text-center">{metadata.term}</span>
        </div>
        <div className="flex border-b border-gray-400 border-dotted pb-0.5">
          <span className="font-bold min-w-[100px]">Closing Date:</span>
          <span className="flex-1 text-center">{metadata.closingDate}</span>
        </div>
        <div className="flex border-b border-gray-400 border-dotted pb-0.5">
          <span className="font-bold min-w-[100px]">Position:</span>
          <span className="flex-1 text-center">{metadata.position}</span>
        </div>
        <div className="flex border-b border-gray-400 border-dotted pb-0.5">
          <span className="font-bold min-w-[100px]">Next Term Begins:</span>
          <span className="flex-1 text-center">{metadata.nextTermBegins}</span>
        </div>
      </div>

      {/* Main Grades Table */}
      <div className="relative mb-8">
        {/* Watermark Logo */}
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.05] pointer-events-none">
           <svg viewBox="0 0 24 24" className="w-80 h-80" fill="currentColor">
              <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zM3.89 9.5l8.11 4.42 8.11-4.42-8.11-4.42L3.89 9.5z" />
            </svg>
        </div>

        <div className="border border-[#1a365d] overflow-hidden">
          <table className="w-full text-center text-[12px] border-collapse">
            <thead>
              <tr className="border-b border-[#1a365d]">
                <th rowSpan={2} className="border-r border-[#1a365d] p-2 bg-gray-50 text-left w-1/3">SUBJECT</th>
                <th className="border-r border-[#1a365d] p-1 font-bold">CLASS SCORE</th>
                <th className="border-r border-[#1a365d] p-1 font-bold">EXAM SCORE</th>
                <th className="border-r border-[#1a365d] p-1 font-bold">TOTAL SCORE</th>
                <th rowSpan={2} className="border-r border-[#1a365d] p-2 bg-gray-50">POSITION IN SUBJECT</th>
                <th rowSpan={2} className="p-2 bg-gray-50">REMARKS</th>
              </tr>
              <tr className="border-b border-[#1a365d]">
                <th className="border-r border-[#1a365d] p-1 font-bold">50%</th>
                <th className="border-r border-[#1a365d] p-1 font-bold">50%</th>
                <th className="border-r border-[#1a365d] p-1 font-bold">100%</th>
              </tr>
            </thead>
            <tbody>
              {results.map((item, idx) => (
                <tr key={idx} className="border-b border-[#1a365d]">
                  <td className="border-r border-[#1a365d] p-2 text-left font-bold uppercase">{item.name}</td>
                  <td className="border-r border-[#1a365d] p-2">{item.classWeighted.toFixed(0)}</td>
                  <td className="border-r border-[#1a365d] p-2">{item.examWeighted.toFixed(0)}</td>
                  <td className="border-r border-[#1a365d] p-2 font-bold">{item.finalScore.toFixed(0)}</td>
                  <td className="border-r border-[#1a365d] p-2">-</td>
                  <td className="p-2">
                    {item.finalScore >= 80 ? 'Excellent' : item.finalScore >= 70 ? 'V. Good' : item.finalScore >= 60 ? 'Good' : item.finalScore >= 50 ? 'Fair' : 'Needs Imp.'}
                  </td>
                </tr>
              ))}
              <tr className="bg-gray-50 font-bold">
                <td colSpan={3} className="border-r border-[#1a365d] p-2 text-center tracking-widest">GRAND TOTAL:</td>
                <td className="border-r border-[#1a365d] p-2">{grandTotal.toFixed(0)}</td>
                <td className="border-r border-[#1a365d] p-2"></td>
                <td className="p-2"></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Footer Details */}
      <div className="space-y-4 text-[13px] px-2 mb-12">
        <div className="flex gap-12">
          <div className="flex border-b border-gray-400 border-dotted flex-1">
            <span className="font-bold min-w-[90px]">Attendance:</span>
            <span className="flex-1 text-center">{metadata.attendance}</span>
            <span className="mx-2">Out of</span>
            <span className="flex-1 text-center">{metadata.attendanceOutOf}</span>
          </div>
          <div className="flex border-b border-gray-400 border-dotted flex-1">
            <span className="font-bold min-w-[90px]">Promoted To:</span>
            <span className="flex-1 text-center">{metadata.promotedTo || '...'}</span>
          </div>
        </div>

        <div className="flex border-b border-gray-400 border-dotted">
          <span className="font-bold min-w-[90px]">Attitude:</span>
          <span className="flex-1 italic">{metadata.attitude}</span>
        </div>

        <div className="flex border-b border-gray-400 border-dotted">
          <span className="font-bold min-w-[90px]">Interest:</span>
          <span className="flex-1 italic">{metadata.interest}</span>
        </div>

        <div className="flex border-b border-gray-400 border-dotted min-h-[40px] items-end">
          <span className="font-bold min-w-[160px]">Class Teacher's Remarks:</span>
          <span className="flex-1 italic text-sm">{metadata.classTeacherRemarks}</span>
        </div>

        <div className="flex border-b border-gray-400 border-dotted min-h-[40px] items-end">
          <span className="font-bold min-w-[160px]">Head Teacher's Remarks:</span>
          <span className="flex-1 italic text-sm">{metadata.headTeacherRemarks}</span>
        </div>
      </div>

      {/* Signature Section */}
      <div className="mt-12 pt-12 flex justify-between px-4 text-[12px] font-bold">
        <div className="text-center w-[200px]">
          <div className="border-t-2 border-[#1a365d] pt-2">Class Teacher's Signature</div>
        </div>
        <div className="text-center w-[250px]">
          <div className="border-t-2 border-[#1a365d] pt-2">Head Teacher's Signature & Stamp</div>
        </div>
      </div>
    </div>
  );
}
