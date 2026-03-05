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
  "Mathematics",
  "English Language",
  "Integrated Science",
  "Social Studies",
  "Physics",
  "Chemistry",
  "Biology",
  "Information Technology",
  "Creative Arts",
  "Physical Education"
];
