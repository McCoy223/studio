"use client";

import React from "react";
import { CalculatedSubject, ReportMetadata } from "@/lib/grading";

interface PrintableReportProps {
  studentName: string;
  results: CalculatedSubject[];
  metadata: ReportMetadata;
  logoUrl?: string;
}

export default function PrintableReport({ studentName, results, metadata, logoUrl }: PrintableReportProps) {
  const grandTotal = results.reduce((acc, curr) => acc + curr.finalScore, 0);

  return (
    <div className="report-page bg-white p-2 print:p-0">
      {/* Outer Border Frame - Thick Royal Blue */}
      <div className="border-[6px] border-[#0022a1] p-8 min-h-[1080px] flex flex-col relative overflow-hidden font-sans bg-white">
        
        {/* Header Section */}
        <div className="flex justify-between items-start mb-4">
          {/* Custom Logo Upload */}
          <div className="relative w-36 h-36 flex-shrink-0 flex items-center justify-center">
            {logoUrl ? (
              <img 
                src={logoUrl} 
                alt="School Logo" 
                className="max-w-full max-h-full object-contain"
              />
            ) : (
              <div className="w-full h-full border-2 border-dashed border-primary/20 flex items-center justify-center text-[10px] text-muted-foreground uppercase text-center font-bold px-2">
                No Logo<br/>Uploaded
              </div>
            )}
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

        {/* Horizontal Red Rule */}
        <div className="h-[3px] bg-red-600 w-full mb-6" />

        {/* Title Banner */}
        <div className="bg-[#0022a1] text-white py-4 rounded-[40px] text-center mb-10 mx-16 border-2 border-[#0022a1]">
          <h2 className="text-[26px] font-black tracking-[0.25em] uppercase italic">Pupil's Terminal Report</h2>
        </div>

        {/* Metadata Section */}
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

          <div className="grid grid-cols-2 gap-x-20">
            <div className="flex items-end gap-2">
              <span className="font-bold whitespace-nowrap">POSITION:</span>
              <div className="flex-1 border-b-[2px] border-[#0022a1] border-dotted h-7 font-black px-2 text-center uppercase text-lg">
                {metadata.position}
              </div>
            </div>
            <div className="flex items-end gap-2">
              <span className="font-bold whitespace-nowrap">CLOSING DATE:</span>
              <div className="flex-1 border-b-[2px] border-[#0022a1] border-dotted h-7 font-black px-2 text-center text-lg">
                {metadata.closingDate}
              </div>
            </div>
          </div>

          <div className="flex items-end gap-2">
            <span className="font-bold whitespace-nowrap">NEXT TERM BEGINS:</span>
            <div className="flex-1 border-b-[2px] border-[#0022a1] border-dotted h-7 font-black px-4 uppercase text-lg">
              {metadata.nextTermBegins}
            </div>
          </div>
        </div>

        {/* Grades Table */}
        <div className="relative mb-10 px-2 flex-grow">
          {/* Watermark */}
          <div className="absolute inset-0 flex items-center justify-center opacity-[0.05] pointer-events-none">
             {logoUrl && <img src={logoUrl} alt="watermark" className="w-[500px] grayscale" />}
          </div>

          <table className="w-full border-collapse border-[3px] border-[#0022a1] text-[14px] relative z-10 bg-white/60">
            <thead>
              <tr className="bg-[#0022a1]/5">
                <th className="border-[2px] border-[#0022a1] p-4 text-left w-[35%] font-black uppercase text-[#0022a1]">SUBJECT</th>
                <th className="border-[2px] border-[#0022a1] p-1 text-center w-[12%] text-[#0022a1]">
                  <p className="font-bold text-[11px] leading-tight">CLASS SCORE</p>
                  <p className="font-black border-t-2 border-[#0022a1] mt-1 pt-1">50%</p>
                </th>
                <th className="border-[2px] border-[#0022a1] p-1 text-center w-[12%] text-[#0022a1]">
                  <p className="font-bold text-[11px] leading-tight">EXAM SCORE</p>
                  <p className="font-black border-t-2 border-[#0022a1] mt-1 pt-1">50%</p>
                </th>
                <th className="border-[2px] border-[#0022a1] p-1 text-center w-[12%] text-[#0022a1]">
                  <p className="font-bold text-[11px] leading-tight">TOTAL SCORE</p>
                  <p className="font-black border-t-2 border-[#0022a1] mt-1 pt-1">100%</p>
                </th>
                <th className="border-[2px] border-[#0022a1] p-1 text-center w-[12%] text-[#0022a1] leading-none">
                  <p className="font-black text-[10px] uppercase">POSITION IN SUBJECT</p>
                </th>
                <th className="border-[2px] border-[#0022a1] p-2 text-center text-[#0022a1] font-black uppercase text-[12px]">REMARKS</th>
              </tr>
            </thead>
            <tbody>
              {results.map((item, idx) => (
                <tr key={idx} className="h-10">
                  <td className="border-[2px] border-[#0022a1] px-5 font-black text-[#0022a1] text-[13px] uppercase">{item.name}</td>
                  <td className="border-[2px] border-[#0022a1] text-center font-bold text-[#0022a1]">{item.classWeighted.toFixed(0)}</td>
                  <td className="border-[2px] border-[#0022a1] text-center font-bold text-[#0022a1]">{item.examWeighted.toFixed(0)}</td>
                  <td className="border-[2px] border-[#0022a1] text-center font-black text-[#0022a1] bg-[#0022a1]/5">{item.finalScore.toFixed(0)}</td>
                  <td className="border-[2px] border-[#0022a1] text-center font-bold text-[#0022a1]">-</td>
                  <td className="border-[2px] border-[#0022a1] text-center italic text-[12px] font-black text-[#0022a1] uppercase">
                    {item.finalScore >= 80 ? 'EXCELLENT' : item.finalScore >= 70 ? 'VERY GOOD' : item.finalScore >= 60 ? 'GOOD' : item.finalScore >= 50 ? 'CREDIT' : 'PASS'}
                  </td>
                </tr>
              ))}
              <tr className="bg-white h-14">
                <td colSpan={3} className="border-[2px] border-[#0022a1] text-right pr-10 font-black uppercase text-[#0022a1] text-lg">GRAND TOTAL:</td>
                <td className="border-[2px] border-[#0022a1] text-center font-black text-[22px] bg-[#0022a1]/10 text-[#0022a1]">{grandTotal.toFixed(0)}</td>
                <td className="border-[2px] border-[#0022a1]"></td>
                <td className="border-[2px] border-[#0022a1]"></td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Remarks and Status Section */}
        <div className="space-y-5 text-[15px] px-8 mb-14 text-[#0022a1]">
          <div className="grid grid-cols-3 gap-16">
            <div className="flex items-end gap-2">
              <span className="font-bold whitespace-nowrap">ATTENDANCE:</span>
              <div className="flex-1 border-b-[2px] border-[#0022a1] border-dotted h-7 font-black text-center text-lg">{metadata.attendance}</div>
            </div>
            <div className="flex items-end gap-2">
              <span className="font-bold whitespace-nowrap">OUT OF:</span>
              <div className="flex-1 border-b-[2px] border-[#0022a1] border-dotted h-7 font-black text-center text-lg">{metadata.attendanceOutOf}</div>
            </div>
            <div className="flex items-end gap-2">
              <span className="font-bold whitespace-nowrap">PROMOTED TO:</span>
              <div className="flex-1 border-b-[2px] border-[#0022a1] border-dotted h-7 font-black text-center uppercase text-lg">{metadata.promotedTo}</div>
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
              <div className="flex-1 border-b-[2px] border-[#0022a1] border-dotted h-7 italic font-black px-4 uppercase text-lg leading-tight">
                {rem.value}
              </div>
            </div>
          ))}
        </div>

        {/* Signature Blocks */}
        <div className="mt-auto grid grid-cols-2 gap-32 px-10 pb-12">
          <div className="text-center">
            <div className="border-b-[2.5px] border-[#0022a1] h-14 mb-4"></div>
            <p className="text-[14px] font-black uppercase text-[#0022a1] tracking-tight">Class Teacher's Signature</p>
          </div>
          <div className="text-center">
            <div className="border-b-[2.5px] border-[#0022a1] h-14 mb-4"></div>
            <p className="text-[14px] font-black uppercase text-[#0022a1] tracking-tight">Head Teacher's Signature & Stamp</p>
          </div>
        </div>

      </div>
    </div>
  );
}
