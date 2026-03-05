
export interface SubjectGrade {
  name: string;
  classRaw: number; // base 20
  examRaw: number;  // base 100
}

export interface CalculatedSubject {
  name: string;
  classWeighted: number; // 50% scale
  examWeighted: number;  // 50% scale
  finalScore: number;    // 100% scale
}

export type ReportTemplate = "ntba-official" | "classic-academic" | "modern-minimalist";

export interface ReportMetadata {
  academicYearStart: string;
  academicYearEnd: string;
  term: string;
  class: string;
  noOnRoll: string;
  position: string;
  closingDate: string;
  nextTermBegins: string;
  attendance: string;
  attendanceOutOf: string;
  promotedTo: string;
  attitude: string;
  interest: string;
  classTeacherRemarks: string;
  headTeacherRemarks: string;
  template: ReportTemplate;
}

export const normalizeClassScore = (raw: number): number => {
  return (raw / 20) * 50;
};

export const normalizeExamScore = (raw: number): number => {
  return (raw / 100) * 50;
};

export const calculateSubject = (subject: SubjectGrade): CalculatedSubject => {
  const classWeighted = normalizeClassScore(subject.classRaw);
  const examWeighted = normalizeExamScore(subject.examRaw);
  return {
    name: subject.name,
    classWeighted,
    examWeighted,
    finalScore: classWeighted + examWeighted,
  };
};

export const DEFAULT_SUBJECTS = [
  "LANGUAGE AND LITERACY",
  "MATHEMATICS",
  "SCIENCE",
  "NUMERACY",
  "CREATIVE ARTS / COLOURING",
  "OUR WORLD AND OUR PEOPLE (OWOP)",
  "HISTORY",
  "GHANAIAN LANGUAGE",
  "PRE-WRITING",
  "PHONICS"
];
