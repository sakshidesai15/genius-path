export interface ExamItem {
  id: string;
  name: string;
  category: "RPSC" | "RSMSSB";
  description: string;
  syllabus: string[];
  duration: string;
  totalMarks: number;
}

export interface Course {
  id: string;
  title: string;
  examId: string;
  faculty: string;
  duration: string;
  lessonsCount: number;
  price: number;
  originalPrice: number;
  rating: number;
  features: string[];
  isPopular?: boolean;
}

export interface CurrentAffairsItem {
  id: string;
  title: string;
  category: "Rajasthan" | "National" | "International" | "PIB" | "Newspaper";
  date: string;
  content: string;
  summaryPoints: string[];
}

export interface MCQ {
  id: string;
  question: string;
  options: string[];
  correctOptionIndex: number;
  explanation: string;
  category: string;
}

export interface Testimonial {
  id: string;
  name: string;
  examCleared: string;
  year: string;
  rank: string;
  text: string;
  image: string;
  rating: number;
}

export interface MockTest {
  id: string;
  title: string;
  examCategory: string;
  questionsCount: number;
  timeMinutes: number;
  avgScore: string;
}

export interface YouTubeLesson {
  id: string;
  title: string;
  description: string;
  youtubeUrl: string;
  duration: string;
  tag: string;
}
