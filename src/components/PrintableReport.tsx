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

  return (
    <div className="report-page bg-white p-2 print:p-0">
      {/* Outer Border Frame */}
      <div className="border-[3px] border-[#0022a1] p-8 min-h-[1050px] flex flex-col relative overflow-hidden font-sans">
        
        {/* Header Section */}
        <div className="flex justify-between items-start mb-4">
          <div className="relative w-28 h-28 flex-shrink-0">
            <Image 
              src="/logo.png" 
              alt="NTBA Logo" 
              width={112}
              height={112}
              className="object-contain"
              priority
              onError={(e) => {
                (e.target as any).src = "https://picsum.photos/seed/school/200/200";
              }}
            />
          </div>
          
          <div className="flex-1 text-center">
            <h1 className="text-4xl font-black text-red-600 tracking-tight uppercase leading-none mb-1">
              New Testament Baptist Academy
            </h1>
            <div className="text-[13px] font-bold text-[#0022a1] space-y-0.5">
              <p>Address: P.O. Box 15783</p>
              <p>Location: Afarncho-Bronkrong (Red Park Area)</p>
              <p>Tel: +233 24 127 8727 / +233 24 427 9458</p>
            </div>
          </div>
          
          <div className="w-28 h-28 invisible" />
        </div>

        {/* Red Divider */}
        <div className="h-0.5 bg-red-600 w-full mb-6" />

        {/* Title Banner */}
        <div className="bg-[#0022a1] text-white py-2 rounded-[20px] text-center mb-8 mx-4">
          <h2 className="text-xl font-black tracking-widest uppercase italic">Pupil's Terminal Report</h2>
        </div>

        {/* Metadata Section */}
        <div className="space-y-4 text-[14px] px-4 mb-8 text-[#0022a1]">
          <div className="flex items-end gap-2">
            <span className="font-bold whitespace-nowrap">Name:</span>
            <div className="flex-1 border-b-[1px] border-[#0022a1] border-dotted h-5 font-bold px-4 uppercase">
              {studentName}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-12">
            <div className="flex items-end gap-2">
              <span className="font-bold whitespace-nowrap">Academic Year:</span>
              <div className="flex-1 border-b-[1px] border-[#0022a1] border-dotted h-5 font-bold px-2 text-center">
                20 <span className="underline">{metadata.academicYearStart.slice(-2)}</span> / 20 <span className="underline">{metadata.academicYearEnd.slice(-2)}</span>
              </div>
            </div>
            <div className="flex items-end gap-2">
              <span className="font-bold whitespace-nowrap">Class:</span>
              <div className="flex-1 border-b-[1px] border-[#0022a1] border-dotted h-5 font-bold px-2 text-center">
                {metadata.class}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-12">
            <div className="flex items-end gap-2">
              <span className="font-bold whitespace-nowrap">Term:</span>
              <div className="flex-1 border-b-[1px] border-[#0022a1] border-dotted h-5 font-bold px-2 text-center">
                {metadata.term}
              </div>
            </div>
            <div className="flex items-end gap-2">
              <span className="font-bold whitespace-nowrap">No. on Roll:</span>
              <div className="flex-1 border-b-[1px] border-[#0022a1] border-dotted h-5 font-bold px-2 text-center">
                {metadata.noOnRoll}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-12">
            <div className="flex items-end gap-2">
              <span className="font-bold whitespace-nowrap">Position:</span>
              <div className="flex-1 border-b-[1px] border-[#0022a1] border-dotted h-5 font-bold px-2 text-center">
                {metadata.position}
              </div>
            </div>
            <div className="flex items-end gap-2">
              <span className="font-bold whitespace-nowrap">Closing Date:</span>
              <div className="flex-1 border-b-[1px] border-[#0022a1] border-dotted h-5 font-bold px-2 text-center">
                {metadata.closingDate}
              </div>
            </div>
          </div>

          <div className="flex items-end gap-2">
            <span className="font-bold whitespace-nowrap">Next Term Begins:</span>
            <div className="flex-1 border-b-[1px] border-[#0022a1] border-dotted h-5 font-bold px-2">
              {metadata.nextTermBegins}
            </div>
          </div>
        </div>

        {/* Grades Table */}
        <div className="relative mb-8 px-4 flex-grow">
          {/* Watermark */}
          <div className="absolute inset-0 flex items-center justify-center opacity-[0.05] pointer-events-none">
             <Image src="/logo.png" alt="watermark" width={350} height={350} className="grayscale" />
          </div>

          <table className="w-full border-collapse border-[2px] border-[#0022a1] text-[12px] relative z-10 bg-white/50">
            <thead>
              <tr className="bg-white">
                <th className="border-[2px] border-[#0022a1] p-2 text-left w-[40%] font-black uppercase text-[#0022a1]">SUBJECT</th>
                <th className="border-[2px] border-[#0022a1] p-1 text-center w-[12%] text-[#0022a1]">
                  <p className="font-bold text-[10px]">CLASS SCORE</p>
                  <p className="font-black border-t border-[#0022a1]/20 mt-1">50%</p>
                </th>
                <th className="border-[2px] border-[#0022a1] p-1 text-center w-[12%] text-[#0022a1]">
                  <p className="font-bold text-[10px]">EXAM SCORE</p>
                  <p className="font-black border-t border-[#0022a1]/20 mt-1">50%</p>
                </th>
                <th className="border-[2px] border-[#0022a1] p-1 text-center w-[12%] text-[#0022a1]">
                  <p className="font-bold text-[10px]">TOTAL SCORE</p>
                  <p className="font-black border-t border-[#0022a1]/20 mt-1">100%</p>
                </th>
                <th className="border-[2px] border-[#0022a1] p-1 text-center w-[12%] text-[#0022a1] leading-tight">
                  <p className="font-bold text-[10px]">POSITION IN SUBJECT</p>
                </th>
                <th className="border-[2px] border-[#0022a1] p-2 text-center text-[#0022a1] font-bold">REMARKS</th>
              </tr>
            </thead>
            <tbody>
              {results.map((item, idx) => (
                <tr key={idx} className="h-8">
                  <td className="border-[2px] border-[#0022a1] px-4 font-bold text-[#0022a1] text-[11px] uppercase">{item.name}</td>
                  <td className="border-[2px] border-[#0022a1] text-center font-bold">{item.classWeighted.toFixed(0)}</td>
                  <td className="border-[2px] border-[#0022a1] text-center font-bold">{item.examWeighted.toFixed(0)}</td>
                  <td className="border-[2px] border-[#0022a1] text-center font-black bg-[#0022a1]/5">{item.finalScore.toFixed(0)}</td>
                  <td className="border-[2px] border-[#0022a1] text-center">-</td>
                  <td className="border-[2px] border-[#0022a1] text-center italic text-[10px] font-bold text-[#0022a1]">
                    {item.finalScore >= 80 ? 'EXCELLENT' : item.finalScore >= 70 ? 'VERY GOOD' : item.finalScore >= 60 ? 'GOOD' : item.finalScore >= 50 ? 'CREDIT' : 'PASS'}
                  </td>
                </tr>
              ))}
              <tr className="bg-white h-10">
                <td colSpan={3} className="border-[2px] border-[#0022a1] text-right pr-6 font-black uppercase text-[#0022a1]">GRAND TOTAL:</td>
                <td className="border-[2px] border-[#0022a1] text-center font-black text-[14px] bg-[#0022a1]/10 text-[#0022a1]">{grandTotal.toFixed(0)}</td>
                <td className="border-[2px] border-[#0022a1]"></td>
                <td className="border-[2px] border-[#0022a1]"></td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Remarks Section */}
        <div className="space-y-4 text-[13px] px-4 mb-12 text-[#0022a1]">
          <div className="grid grid-cols-3 gap-8">
            <div className="flex items-end gap-2">
              <span className="font-bold whitespace-nowrap">Attendance:</span>
              <div className="flex-1 border-b-[1px] border-[#0022a1] border-dotted h-5 font-bold text-center">{metadata.attendance}</div>
            </div>
            <div className="flex items-end gap-2">
              <span className="font-bold whitespace-nowrap">Out of:</span>
              <div className="flex-1 border-b-[1px] border-[#0022a1] border-dotted h-5 font-bold text-center">{metadata.attendanceOutOf}</div>
            </div>
            <div className="flex items-end gap-2">
              <span className="font-bold whitespace-nowrap">Promoted To:</span>
              <div className="flex-1 border-b-[1px] border-[#0022a1] border-dotted h-5 font-bold text-center">{metadata.promotedTo}</div>
            </div>
          </div>

          {[
            { label: "Attitude:", value: metadata.attitude },
            { label: "Interest:", value: metadata.interest },
            { label: "Class Teacher's Remarks:", value: metadata.classTeacherRemarks },
            { label: "Head Teacher's Remarks:", value: metadata.headTeacherRemarks },
          ].map((rem, i) => (
            <div key={i} className="flex items-end gap-2">
              <span className="font-bold whitespace-nowrap">{rem.label}</span>
              <div className="flex-1 border-b-[1px] border-[#0022a1] border-dotted h-5 italic font-bold px-2">
                {rem.value}
              </div>
            </div>
          ))}
        </div>

        {/* Validation Section */}
        <div className="mt-auto grid grid-cols-2 gap-20 px-4 pb-8">
          <div className="text-center">
            <div className="border-b-[1.5px] border-[#0022a1] h-10 mb-2"></div>
            <p className="text-[12px] font-black uppercase text-[#0022a1]">Class Teacher's Signature</p>
          </div>
          <div className="text-center">
            <div className="border-b-[1.5px] border-[#0022a1] h-10 mb-2"></div>
            <p className="text-[12px] font-black uppercase text-[#0022a1]">Head Teacher's Signature & Stamp</p>
          </div>
        </div>

      </div>
    </div>
  );
}
