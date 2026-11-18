export interface Course {
  id: string;
  name: string;
  credits: number;
  grade: string;
}

export const GRADE_POINTS: Record<string, number> = {
  'A+': 4.0,
  'A': 4.0,
  'A-': 3.7,
  'B+': 3.3,
  'B': 3.0,
  'B-': 2.7,
  'C+': 2.3,
  'C': 2.0,
  'C-': 1.7,
  'D+': 1.3,
  'D': 1.0,
  'F': 0.0,
};

export function calculateGPA(courses: Course[]): { gpa: number; totalCredits: number } {
  let totalPoints = 0;
  let totalCredits = 0;
  for (const course of courses) {
    const points = GRADE_POINTS[course.grade] ?? 0;
    totalPoints += points * course.credits;
    totalCredits += course.credits;
  }
  const gpa = totalCredits > 0 ? totalPoints / totalCredits : 0;
  return { gpa: Math.round(gpa * 100) / 100, totalCredits };
}
