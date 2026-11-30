/**
 * Mock data for the dashboard and the landing page catalog.
 * Replace these with calls to your database or API.
 */

export const currentUser = {
  name: "Nadia Rahman",
  email: "nadia@rahmandesign.school",
  school: "Rahman Design School",
  plan: "Creator",
};

export const stats = [
  { label: "Revenue this month", value: "$24,860", change: 18.4 },
  { label: "Active students", value: "1,942", change: 7.6 },
  { label: "Lessons completed", value: "11,308", change: 12.2 },
  { label: "Refund rate", value: "1.2%", change: -0.3, invertGood: true },
];

export const revenueByMonth = [
  { month: "Jan", value: 8200 },
  { month: "Feb", value: 9100 },
  { month: "Mar", value: 12800 },
  { month: "Apr", value: 11400 },
  { month: "May", value: 13900 },
  { month: "Jun", value: 15200 },
  { month: "Jul", value: 14100 },
  { month: "Aug", value: 16800 },
  { month: "Sep", value: 19400 },
  { month: "Oct", value: 18700 },
  { month: "Nov", value: 21900 },
  { month: "Dec", value: 24860 },
];

export const salesChannels = [
  { source: "Email list", share: 38 },
  { source: "YouTube", share: 27 },
  { source: "Affiliates", share: 16 },
  { source: "Organic search", share: 12 },
  { source: "Instagram", share: 7 },
];

/* ─── Courses ──────────────────────────────────────────────────────── */

export type CourseCategory = "Design" | "Development" | "Business" | "Photography" | "Marketing";
export type CourseStatus = "Published" | "Draft";

export type Course = {
  id: string;
  title: string;
  instructor: string;
  category: CourseCategory;
  level: "Beginner" | "Intermediate" | "Advanced";
  /** Any CSS background, used for the cover so no image files are needed. */
  cover: string;
  lessons: number;
  hours: number;
  students: number;
  revenue: number;
  price: number;
  rating: number;
  status: CourseStatus;
  updated: string;
};

export const courses: Course[] = [
  {
    id: "ui-foundations",
    title: "UI Design Foundations",
    instructor: "Nadia Rahman",
    category: "Design",
    level: "Beginner",
    cover: "linear-gradient(135deg, #6366f1 0%, #a855f7 55%, #f472b6 100%)",
    lessons: 42,
    hours: 6.5,
    students: 812,
    revenue: 96_628,
    price: 149,
    rating: 4.9,
    status: "Published",
    updated: "2026-11-18",
  },
  {
    id: "design-systems",
    title: "Design Systems in Figma",
    instructor: "Nadia Rahman",
    category: "Design",
    level: "Intermediate",
    cover: "linear-gradient(135deg, #0ea5e9 0%, #6366f1 100%)",
    lessons: 36,
    hours: 5,
    students: 524,
    revenue: 93_796,
    price: 179,
    rating: 4.8,
    status: "Published",
    updated: "2026-10-30",
  },
  {
    id: "portfolio-sprint",
    title: "The 30-Day Portfolio Sprint",
    instructor: "Nadia Rahman",
    category: "Business",
    level: "Beginner",
    cover: "linear-gradient(135deg, #f59e0b 0%, #f97316 50%, #ef4444 100%)",
    lessons: 30,
    hours: 4,
    students: 398,
    revenue: 31_442,
    price: 79,
    rating: 4.7,
    status: "Published",
    updated: "2026-09-12",
  },
  {
    id: "react-for-designers",
    title: "React for Designers",
    instructor: "Leo Martins",
    category: "Development",
    level: "Intermediate",
    cover: "linear-gradient(135deg, #10b981 0%, #0ea5e9 100%)",
    lessons: 48,
    hours: 9,
    students: 208,
    revenue: 41_392,
    price: 199,
    rating: 4.8,
    status: "Published",
    updated: "2026-11-02",
  },
  {
    id: "product-photography",
    title: "Product Photography at Home",
    instructor: "Aiko Tanaka",
    category: "Photography",
    level: "Beginner",
    cover: "linear-gradient(135deg, #1e1b4b 0%, #4338ca 60%, #fbbf24 100%)",
    lessons: 24,
    hours: 3.5,
    students: 0,
    revenue: 0,
    price: 99,
    rating: 0,
    status: "Draft",
    updated: "2026-11-25",
  },
  {
    id: "launch-your-course",
    title: "Launch Your First Course",
    instructor: "Nadia Rahman",
    category: "Marketing",
    level: "Advanced",
    cover: "linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)",
    lessons: 18,
    hours: 2.5,
    students: 0,
    revenue: 0,
    price: 129,
    rating: 0,
    status: "Draft",
    updated: "2026-11-21",
  },
];

/** Public catalog shown on the landing page. */
export const catalog: Course[] = [
  ...courses.filter((c) => c.status === "Published"),
  {
    id: "brand-strategy",
    title: "Brand Strategy for Freelancers",
    instructor: "Marcus Hale",
    category: "Business",
    level: "Intermediate",
    cover: "linear-gradient(135deg, #312e81 0%, #7c3aed 100%)",
    lessons: 27,
    hours: 4.5,
    students: 1_420,
    revenue: 0,
    price: 119,
    rating: 4.9,
    status: "Published",
    updated: "2026-10-01",
  },
  {
    id: "short-form-video",
    title: "Short-Form Video That Sells",
    instructor: "Priya Desai",
    category: "Marketing",
    level: "Beginner",
    cover: "linear-gradient(135deg, #f43f5e 0%, #f59e0b 100%)",
    lessons: 22,
    hours: 3,
    students: 2_310,
    revenue: 0,
    price: 89,
    rating: 4.8,
    status: "Published",
    updated: "2026-11-10",
  },
];

/* ─── Students ─────────────────────────────────────────────────────── */

export type Student = {
  id: string;
  name: string;
  email: string;
  courseId: string;
  progress: number; // 0–100
  enrolled: string;
  lastActive: string;
};

export const students: Student[] = [
  { id: "st1", name: "Olivia Martin", email: "olivia.m@mail.com", courseId: "ui-foundations", progress: 100, enrolled: "2026-06-04", lastActive: "2 days ago" },
  { id: "st2", name: "Liam Johnson", email: "liam.j@mail.com", courseId: "design-systems", progress: 72, enrolled: "2026-09-15", lastActive: "Today" },
  { id: "st3", name: "Emma Davis", email: "emma.d@mail.com", courseId: "ui-foundations", progress: 45, enrolled: "2026-10-02", lastActive: "Yesterday" },
  { id: "st4", name: "Noah Wilson", email: "noah.w@mail.com", courseId: "portfolio-sprint", progress: 90, enrolled: "2026-08-21", lastActive: "Today" },
  { id: "st5", name: "Ava Thompson", email: "ava.t@mail.com", courseId: "react-for-designers", progress: 18, enrolled: "2026-11-11", lastActive: "3 days ago" },
  { id: "st6", name: "Elijah Brown", email: "elijah.b@mail.com", courseId: "design-systems", progress: 100, enrolled: "2026-05-30", lastActive: "1 week ago" },
  { id: "st7", name: "Sophia Garcia", email: "sophia.g@mail.com", courseId: "ui-foundations", progress: 63, enrolled: "2026-09-28", lastActive: "Today" },
  { id: "st8", name: "James Miller", email: "james.m@mail.com", courseId: "portfolio-sprint", progress: 5, enrolled: "2026-11-24", lastActive: "Today" },
  { id: "st9", name: "Isabella Moore", email: "isabella.m@mail.com", courseId: "react-for-designers", progress: 54, enrolled: "2026-10-19", lastActive: "Yesterday" },
  { id: "st10", name: "Lucas Taylor", email: "lucas.t@mail.com", courseId: "ui-foundations", progress: 27, enrolled: "2026-11-03", lastActive: "4 days ago" },
  { id: "st11", name: "Mia Anderson", email: "mia.a@mail.com", courseId: "design-systems", progress: 81, enrolled: "2026-08-08", lastActive: "2 days ago" },
  { id: "st12", name: "Henry Thomas", email: "henry.t@mail.com", courseId: "portfolio-sprint", progress: 0, enrolled: "2026-11-26", lastActive: "Never" },
];

export const recentActivity = [
  { who: "James Miller", what: "enrolled in The 30-Day Portfolio Sprint", when: "6 min ago" },
  { who: "Olivia Martin", what: "earned a certificate for UI Design Foundations", when: "1 hour ago" },
  { who: "Liam Johnson", what: "asked a question in Module 4: Tokens", when: "3 hours ago" },
  { who: "Noah Wilson", what: "left a 5-star review", when: "Yesterday" },
  { who: "Ava Thompson", what: "bought the Designer Bundle", when: "Yesterday" },
];

export const invoices = [
  { id: "INV-3091", date: "2026-11-01", amount: 39, status: "Paid" },
  { id: "INV-2874", date: "2026-10-01", amount: 39, status: "Paid" },
  { id: "INV-2650", date: "2026-09-01", amount: 39, status: "Paid" },
  { id: "INV-2433", date: "2026-08-01", amount: 39, status: "Paid" },
];
