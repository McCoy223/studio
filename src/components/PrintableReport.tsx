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
    <div className="report-page bg-white p-2 print:p-0">
      {/* Outer Border Frame - Exactly like the image */}
      <div className="border-[4px] border-[#0022a1] p-6 min-h-[1050px] flex flex-col relative overflow-hidden font-sans">
        
        {/* Header Section */}
        <div className="flex justify-between items-start mb-2">
          {/* Logo - Using standard img for better print reliability */}
          <div className="relative w-32 h-32 flex-shrink-0">
            <img 
              src="/logo.png" 
              alt="NTBA Logo" 
              className="w-full h-full object-contain"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = "https://picsum.photos/seed/school/200/200";
              }}
            />
          </div>
          
          <div className="flex-1 text-center pt-2">
            <h1 className="text-[38px] font-black text-red-600 tracking-tighter uppercase leading-none mb-2">
              New Testament Baptist Academy
            </h1>
            <div className="text-[14px] font-bold text-[#0022a1] space-y-0.5 leading-tight">
              <p>Address: P.O. Box 15783</p>
              <p>Location: Afarncho-Bronkrong (Red Park Area)</p>
              <p>Tel: +233 24 127 8727 / +233 24 427 9458</p>
              <p className="mt-2 text-[12px] italic font-black uppercase tracking-widest text-yellow-500">
                "God, Our Source Of Knowledge"
              </p>
            </div>
          </div>
          
          <div className="w-32 h-32 invisible" />
        </div>

        {/* Horizontal Red Rule */}
        <div className="h-0.5 bg-red-600 w-full mb-6" />

        {/* Title Banner - The Blue Box from the image */}
        <div className="bg-[#0022a1] text-white py-3 rounded-[30px] text-center mb-8 mx-12 border-2 border-[#0022a1]">
          <h2 className="text-2xl font-black tracking-[0.2em] uppercase italic">Pupil's Terminal Report</h2>
        </div>

        {/* Metadata Section with Double Dotted Lines appearance */}
        <div className="space-y-4 text-[15px] px-6 mb-8 text-[#0022a1]">
          <div className="flex items-end gap-2">
            <span className="font-bold whitespace-nowrap">NAME:</span>
            <div className="flex-1 border-b-[2px] border-[#0022a1] border-dotted h-6 font-black px-4 uppercase text-lg">
              {studentName}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-16">
            <div className="flex items-end gap-2">
              <span className="font-bold whitespace-nowrap">ACADEMIC YEAR:</span>
              <div className="flex-1 border-b-[2px] border-[#0022a1] border-dotted h-6 font-black px-2 text-center">
                20 <span className="underline decoration-2">{metadata.academicYearStart.slice(-2)}</span> / 20 <span className="underline decoration-2">{metadata.academicYearEnd.slice(-2)}</span>
              </div>
            </div>
            <div className="flex items-end gap-2">
              <span className="font-bold whitespace-nowrap">CLASS:</span>
              <div className="flex-1 border-b-[2px] border-[#0022a1] border-dotted h-6 font-black px-2 text-center uppercase">
                {metadata.class}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-16">
            <div className="flex items-end gap-2">
              <span className="font-bold whitespace-nowrap">TERM:</span>
              <div className="flex-1 border-b-[2px] border-[#0022a1] border-dotted h-6 font-black px-2 text-center uppercase">
                {metadata.term}
              </div>
            </div>
            <div className="flex items-end gap-2">
              <span className="font-bold whitespace-nowrap">NO. ON ROLL:</span>
              <div className="flex-1 border-b-[2px] border-[#0022a1] border-dotted h-6 font-black px-2 text-center">
                {metadata.noOnRoll}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-16">
            <div className="flex items-end gap-2">
              <span className="font-bold whitespace-nowrap">POSITION:</span>
              <div className="flex-1 border-b-[2px] border-[#0022a1] border-dotted h-6 font-black px-2 text-center uppercase">
                {metadata.position}
              </div>
            </div>
            <div className="flex items-end gap-2">
              <span className="font-bold whitespace-nowrap">CLOSING DATE:</span>
              <div className="flex-1 border-b-[2px] border-[#0022a1] border-dotted h-6 font-black px-2 text-center">
                {metadata.closingDate}
              </div>
            </div>
          </div>

          <div className="flex items-end gap-2">
            <span className="font-bold whitespace-nowrap">NEXT TERM BEGINS:</span>
            <div className="flex-1 border-b-[2px] border-[#0022a1] border-dotted h-6 font-black px-4 uppercase">
              {metadata.nextTermBegins}
            </div>
          </div>
        </div>

        {/* Grades Table - Exact Headers and Borders */}
        <div className="relative mb-8 px-2 flex-grow">
          {/* Watermark in Table area */}
          <div className="absolute inset-0 flex items-center justify-center opacity-[0.04] pointer-events-none">
             <img src="/logo.png" alt="watermark" className="w-[450px] grayscale" />
          </div>

          <table className="w-full border-collapse border-[3px] border-[#0022a1] text-[13px] relative z-10 bg-white/40">
            <thead>
              <tr className="bg-white">
                <th className="border-[2px] border-[#0022a1] p-3 text-left w-[35%] font-black uppercase text-[#0022a1]">SUBJECT</th>
                <th className="border-[2px] border-[#0022a1] p-1 text-center w-[12%] text-[#0022a1]">
                  <p className="font-bold text-[10px] leading-tight">CLASS SCORE</p>
                  <p className="font-black border-t-2 border-[#0022a1] mt-1 pt-0.5">50%</p>
                </th>
                <th className="border-[2px] border-[#0022a1] p-1 text-center w-[12%] text-[#0022a1]">
                  <p className="font-bold text-[10px] leading-tight">EXAM SCORE</p>
                  <p className="font-black border-t-2 border-[#0022a1] mt-1 pt-0.5">50%</p>
                </th>
                <th className="border-[2px] border-[#0022a1] p-1 text-center w-[12%] text-[#0022a1]">
                  <p className="font-bold text-[10px] leading-tight">TOTAL SCORE</p>
                  <p className="font-black border-t-2 border-[#0022a1] mt-1 pt-0.5">100%</p>
                </th>
                <th className="border-[2px] border-[#0022a1] p-1 text-center w-[12%] text-[#0022a1] leading-none">
                  <p className="font-bold text-[9px]">POSITION IN SUBJECT</p>
                </th>
                <th className="border-[2px] border-[#0022a1] p-2 text-center text-[#0022a1] font-black uppercase text-[11px]">REMARKS</th>
              </tr>
            </thead>
            <tbody>
              {results.map((item, idx) => (
                <tr key={idx} className="h-9">
                  <td className="border-[2px] border-[#0022a1] px-4 font-black text-[#0022a1] text-[12px] uppercase">{item.name}</td>
                  <td className="border-[2px] border-[#0022a1] text-center font-bold text-[#0022a1]">{item.classWeighted.toFixed(0)}</td>
                  <td className="border-[2px] border-[#0022a1] text-center font-bold text-[#0022a1]">{item.examWeighted.toFixed(0)}</td>
                  <td className="border-[2px] border-[#0022a1] text-center font-black text-[#0022a1] bg-[#0022a1]/5">{item.finalScore.toFixed(0)}</td>
                  <td className="border-[2px] border-[#0022a1] text-center font-bold text-[#0022a1]">-</td>
                  <td className="border-[2px] border-[#0022a1] text-center italic text-[11px] font-black text-[#0022a1] uppercase">
                    {item.finalScore >= 80 ? 'EXCELLENT' : item.finalScore >= 70 ? 'VERY GOOD' : item.finalScore >= 60 ? 'GOOD' : item.finalScore >= 50 ? 'CREDIT' : 'PASS'}
                  </td>
                </tr>
              ))}
              <tr className="bg-white h-12">
                <td colSpan={3} className="border-[2px] border-[#0022a1] text-right pr-8 font-black uppercase text-[#0022a1] text-base">GRAND TOTAL:</td>
                <td className="border-[2px] border-[#0022a1] text-center font-black text-[18px] bg-[#0022a1]/10 text-[#0022a1]">{grandTotal.toFixed(0)}</td>
                <td className="border-[2px] border-[#0022a1]"></td>
                <td className="border-[2px] border-[#0022a1]"></td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Remarks and Status Section */}
        <div className="space-y-4 text-[14px] px-6 mb-12 text-[#0022a1]">
          <div className="grid grid-cols-3 gap-12">
            <div className="flex items-end gap-2">
              <span className="font-bold whitespace-nowrap">ATTENDANCE:</span>
              <div className="flex-1 border-b-[2px] border-[#0022a1] border-dotted h-6 font-black text-center">{metadata.attendance}</div>
            </div>
            <div className="flex items-end gap-2">
              <span className="font-bold whitespace-nowrap">OUT OF:</span>
              <div className="flex-1 border-b-[2px] border-[#0022a1] border-dotted h-6 font-black text-center">{metadata.attendanceOutOf}</div>
            </div>
            <div className="flex items-end gap-2">
              <span className="font-bold whitespace-nowrap">PROMOTED TO:</span>
              <div className="flex-1 border-b-[2px] border-[#0022a1] border-dotted h-6 font-black text-center uppercase">{metadata.promotedTo}</div>
            </div>
          </div>

          {[
            { label: "ATTITUDE:", value: metadata.attitude },
            { label: "INTEREST:", value: metadata.interest },
            { label: "CLASS TEACHER'S REMARKS:", value: metadata.classTeacherRemarks },
            { label: "HEAD TEACHER'S REMARKS:", value: metadata.headTeacherRemarks },
          ].map((rem, i) => (
            <div key={i} className="flex items-end gap-2">
              <span className="font-bold whitespace-nowrap uppercase">{rem.label}</span>
              <div className="flex-1 border-b-[2px] border-[#0022a1] border-dotted h-6 italic font-black px-4 uppercase">
                {rem.value}
              </div>
            </div>
          ))}
        </div>

        {/* Signature Blocks - Precisely like the image */}
        <div className="mt-auto grid grid-cols-2 gap-24 px-6 pb-10">
          <div className="text-center">
            <div className="border-b-[2px] border-[#0022a1] h-12 mb-3"></div>
            <p className="text-[13px] font-black uppercase text-[#0022a1] tracking-tight">Class Teacher's Signature</p>
          </div>
          <div className="text-center">
            <div className="border-b-[2px] border-[#0022a1] h-12 mb-3"></div>
            <p className="text-[13px] font-black uppercase text-[#0022a1] tracking-tight">Head Teacher's Signature & Stamp</p>
          </div>
        </div>

      </div>
    </div>
  );
}
