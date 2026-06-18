import { ExamItem, Course, CurrentAffairsItem, MCQ, Testimonial, MockTest, YouTubeLesson } from "./types";

export const examsList: ExamItem[] = [
  // RPSC Exams
  {
    id: "ras",
    name: "RAS PRE (Rajasthan Administrative Services)",
    category: "RPSC",
    description: "The premier RPSC & RSMSSB exam of Rajasthan for administrative, police, and revenue accounts positions.",
    syllabus: ["Rajasthan History & Culture", "Indian & Rajasthan Geography", "Polity & Economy", "Science & Tech", "Reasoning & Mental Ability"],
    duration: "3 Stage (Prelims, Mains, Interview)",
    totalMarks: 200 // Prelims setup
  },
  {
    id: "rpsc-1st-grade",
    name: "RPSC 1st Grade (School Lecturer)",
    category: "RPSC",
    description: "Recruitment for postgraduate teachers in government schools, covering general awareness and specialized subjects.",
    syllabus: ["Educational Management", "Rajasthan History", "General Mental Ability", "Subject Specialization Paper"],
    duration: "2 Papers (General & Subject)",
    totalMarks: 450
  },
  {
    id: "rpsc-2nd-grade",
    name: "RPSC 2nd Grade (Sr. Teacher)",
    category: "RPSC",
    description: "Recruitment for trained graduate teachers in subjects like SST, Mathematics, English, Hindi, and Science.",
    syllabus: ["Geographical & Historical GK", "Current Affairs of Rajasthan", "India & World GK", "Educational Psychology"],
    duration: "2 Papers",
    totalMarks: 500
  },
  {
    id: "assistant-professor",
    name: "Assistant Professor",
    category: "RPSC",
    description: "Highly competitive exam for collegiate teaching positions in higher education departments in Rajasthan.",
    syllabus: ["Core Speciality Subject I & II", "General Studies of Rajasthan (Paper III)"],
    duration: "3 Papers + Interview",
    totalMarks: 224
  },
  {
    id: "school-lecturer",
    name: "School Lecturer (Sanskrit Edu)",
    category: "RPSC",
    description: "Special recruitments for school lecturers focusing on classical studies and Sanskrit education administrative tracks.",
    syllabus: ["Sanskrit Grammar & Literature", "General Awareness", "Educational Pedagogy"],
    duration: "2 Papers",
    totalMarks: 450
  },

  // RSMSSB Exams
  {
    id: "cet-graduation",
    name: "CET Graduation Level",
    category: "RSMSSB",
    description: "Common Eligibility Test mandatory for graduation level posts including Platoon Commander, Patwari, supervisor, etc.",
    syllabus: ["Rajasthan History & Polity", "Information Technology", "Logical Reasoning", "General Hindi & English"],
    duration: "3 Hours",
    totalMarks: 300
  },
  {
    id: "cet-12th",
    name: "CET 12th Level",
    category: "RSMSSB",
    description: "Common Eligibility Test for senior secondary level posts like Forester, LDC, Clerk Grade II, Constable.",
    syllabus: ["General Science", "Geography of India & Rajasthan", "Everyday Mathematics", "General Hindi & English"],
    duration: "3 Hours",
    totalMarks: 300
  },
  {
    id: "patwari",
    name: "Patwari Recruitment",
    category: "RSMSSB",
    description: "Revenue administration officers at village levels, requiring multi-disciplinary administrative and computational focus.",
    syllabus: ["General Science & Polity", "Mental Ability & Reasoning", "Basic Computer & Geography", "Hindi & English Language"],
    duration: "3 Hours",
    totalMarks: 300
  },
  {
    id: "ldc",
    name: "LDC (Lower Division Clerk) / Clerk II",
    category: "RSMSSB",
    description: "Recruitment for clerical services in various state departments and secretariat offices.",
    syllabus: ["General Knowledge & Science", "Mathematics", "General Hindi", "General English"],
    duration: "2 phases (Written + Typing Test)",
    totalMarks: 200
  },
  {
    id: "junior-assistant",
    name: "Junior Assistant",
    category: "RSMSSB",
    description: "State-level administrative assistant roles across subordinate offices.",
    syllabus: ["General Science", "Mathematics of Secundaria level", "Syllabus on Office Management", "Language proficiency"],
    duration: "3 Hours",
    totalMarks: 200
  },
  {
    id: "vdo",
    name: "VDO (Village Development Officer)",
    category: "RSMSSB",
    description: "Gram Vikas Adhikari exam focusing on rural administration and governance policies in Rajasthan.",
    syllabus: ["Detailed Rajasthan Rural GK", "General Mathematics", "Analytical Reasoning", "Administrative Framework"],
    duration: "2.5 Hours",
    totalMarks: 100
  },
  {
    id: "agriculture-supervisor",
    name: "Agriculture Supervisor",
    category: "RSMSSB",
    description: "Specialized post managing grass-roots agricultural guidance, land measurements, and government crop subsidies.",
    syllabus: ["Agronomy & Horticulture", "Animal Husbandry", "Rajasthan Culture", "General Hindi"],
    duration: "2 Hours",
    totalMarks: 300
  }
];

export const coursesList: Course[] = [
  {
    id: "c-ras-pre-mains",
    title: "RAS Target Batch (Prelims + Mains Complete)",
    examId: "ras",
    faculty: "Hari Ram Gurjar (Senior Mentor)",
    duration: "12 Months",
    lessonsCount: 480,
    price: 4999,
    originalPrice: 14999,
    rating: 4.9,
    features: ["Personalized Mentorship Panel", "120+ Daily Answer Writing Practices", "Complimentary Master Test Series", "Printed PDF Bullet Notes Delivered Home"],
    isPopular: true
  },
  {
    id: "c-rpsc-1st",
    title: "School Lecturer Paper I (General GK & School Management)",
    examId: "rpsc-1st-grade",
    faculty: "Hari Ram Gurjar (Senior Mentor)",
    duration: "6 Months",
    lessonsCount: 220,
    price: 2499,
    originalPrice: 7999,
    rating: 4.8,
    features: ["Focus on Educational Management", "Topic-wise Weekly PDF Workbook", "30 Mock Tests with Native Ranking", "Live Interactive Doubt Solvers"]
  },
  {
    id: "c-rpsc-2nd",
    title: "RPSC 2nd Grade Paper I Master Course",
    examId: "rpsc-2nd-grade",
    faculty: "Hari Ram Gurjar (Senior Mentor)",
    duration: "5 Months",
    lessonsCount: 190,
    price: 1999,
    originalPrice: 5999,
    rating: 4.7,
    features: ["Comprehensive Rajasthan Geography charts", "History audio breakdowns", "Daily MCQ practice templates", "Interactive PYQ solution live discussion"]
  },
  {
    id: "c-cet-grad",
    title: "RSMSSB CET (Graduation Level) Complete Shield Batch",
    examId: "cet-graduation",
    faculty: "Hari Ram Gurjar (Senior Mentor)",
    duration: "6 Months",
    lessonsCount: 280,
    price: 1599,
    originalPrice: 4999,
    rating: 4.8,
    features: ["Maths Shortcut Tricks lectures", "Advanced Computer Literacy series", "All Rajasthan Current updates weekly", "State-integrated Ranking Board Exam System"],
    isPopular: true
  },
  {
    id: "c-patwari-victory",
    title: "Patwari Blueprint Victory Course",
    examId: "patwari",
    faculty: "Hari Ram Gurjar (Senior Mentor)",
    duration: "4 Months",
    lessonsCount: 170,
    price: 1299,
    originalPrice: 3999,
    rating: 4.9,
    features: ["Special focus on Revenue calculation math", "Complete computer application chapters", "Weekly Live Sectional mock tests", "Quick-revision mindmaps folder"]
  }
];

export const currentAffairsList: CurrentAffairsItem[] = [
  {
    id: "ca-1",
    title: "Mukhyamantri Ayushman Durghatna Beema Yojana Guidelines Updated",
    category: "Rajasthan",
    date: "June 06, 2026",
    content: "The Government of Rajasthan has expanded the financial security benefits under the flagship health and accident insurance policies. Key revisions involve faster claim disbursal mechanisms, direct-benefit-transfer systems for affected rural families, and an enhanced cap in corporate tie-up hospitals.",
    summaryPoints: [
      "No premiums for families covered under NFSA, SEC-2011 and small-marginal land boundaries.",
      "Instant compensation protocol established within 7 days of verified rural administrative reporting.",
      "Mandatory integration with digital health accounts (ABHA ids) updated in SSO Rajasthan Portal."
    ]
  },
  {
    id: "ca-2",
    title: "National Clean Air Programme (NCAP) Action Plans for 5 Rajasthan Cities",
    category: "National",
    date: "June 05, 2026",
    content: "Under the central NCAP directive, action plans have been structured for Tonk, Jodhpur, Udaipur, Kota, and Alwar to reduce particulate matter by 40% by 2026. Specialized dust suppression sprinklers, micro-sensory air monitoring networks, and zero-emission e-mobility hubs are being heavily funded.",
    summaryPoints: [
      "Udaipur is designated as the first model 'Green Lake Transport zone'.",
      "Special green buffer belts planned along national bypass stretches around Alwar and Tonk industrial estates."
    ]
  },
  {
    id: "ca-3",
    title: "Rajasthan Startup Policy 2026: iStart Incubator Grants Quadrupled",
    category: "Rajasthan",
    date: "June 03, 2026",
    content: "Aiming to foster high-tech entrepreneurship beyond tier-1 cities, the Department of Information Technology & Communication has revamped iStart benefits. Incubation assistance for rural women founders has raised to dynamic levels, with seed stages matching active scale indices.",
    summaryPoints: [
      "Prototype survival grants increased to ₹5 Lakhs for regional college startups.",
      "Equity seed support scaled up to ₹25 Lakhs per certified climate-tech model.",
      "Setting up regional iStart satellite desks in Bikaner, Jaisalmer, and Pali divisions."
    ]
  },
  {
    id: "ca-4",
    title: "Sovereign Gold Bond (SGB) Series IV Terms & RBI Reserve Rate Highlights",
    category: "PIB",
    date: "May 30, 2026",
    content: "The Reserve Bank of India, in consultation with the central government, released detailed subscription volumes and fractional discount limits for Series IV. Key concepts often queried in state main-exams center on taxation under capital gains acts.",
    summaryPoints: [
      "Nominate up to maximum 4 kg limit for individual and Hindu Undivided Families (HUF).",
      "Capital gains tax exempted on redemption to individuals holding up to maturity indexes of 8 Years."
    ]
  }
];

export const mcqsList: MCQ[] = [
  {
    id: "m-1",
    question: "Under the updated Rajasthan iStart framework of 2026, what is the maximum survival/prototype development grant available to college-level student startups?",
    options: [
      "₹1 Lakh",
      "₹2 Lakhs",
      "₹5 Lakhs",
      "₹10 Lakhs"
    ],
    correctOptionIndex: 2,
    explanation: "As per the recent revamps in Rajasthan Startup Policy highlighted by the DolT&C, the prototype survival grant for state colleges and student innovators has been boosted to ₹5 Lakhs to support rural tech-incubations.",
    category: "Rajasthan Affairs"
  },
  {
    id: "m-2",
    question: "Which of the following cities in Rajasthan has been selected to be developed as the first model 'Green Lake Clean Transport Zone' under NCAP active schemes?",
    options: [
      "Tonk",
      "Jodhpur",
      "Udaipur",
      "Ajmer"
    ],
    correctOptionIndex: 2,
    explanation: "Udaipur, the Lake City, is chosen as the pioneer Green Lake Transport Zone to mandate electric shuttles and zero emission ferries, preserving delicate aquatic flora.",
    category: "Rajasthan Geography & Environment"
  },
  {
    id: "m-3",
    question: "The famous 'Phad Painting' associated with Devnarayan Ji and Pabuji lore belongs primarily to which region of Rajasthan?",
    options: [
      "Shahpura (Bhilwara)",
      "Kishangarh (Ajmer)",
      "Nathdwara (Rajsamand)",
      "Bassii (Chittorgarh)"
    ],
    correctOptionIndex: 0,
    explanation: "Shahpura, recently notified as an independent district (formerly Bhilwara territory), is world-renowned for the traditional Joshi family artists preserving authentic historical scrolls (Phad paintings).",
    category: "Rajasthan Culture & Heritage"
  },
  {
    id: "m-4",
    question: "The historic Battle of Sammel (also known as Battle of Giri Sumel) was fought in which year between Sher Shah Suri and Rao Maldeo of Marwar?",
    options: [
      "1527 AD",
      "1544 AD",
      "1572 AD",
      "1582 AD"
    ],
    correctOptionIndex: 1,
    explanation: "The Battle of Giri Sumel was fought in January 1544 AD. Out of respect for Jaita and Kumpa's legendary velour, Sher Shah Suri uttered the famous words: 'For a handful of bajra, I had almost lost the empire of Hindustan.'",
    category: "Rajasthan Medieval History"
  },
  {
    id: "m-5",
    question: "Against which specific international currency basket does the RBI configure its Nominal Effective Exchange Rate (NEER) index containing sovereign trade weights?",
    options: [
      "5 currencies basket",
      "6 currencies basket",
      "36 currencies basket",
      "40 currencies basket"
    ],
    correctOptionIndex: 3,
    explanation: "In modern economic indices, the RBI tracks NEER and REER based on a multi-currency model encompassing Trade-Weighted baskets of 40 sovereign trading countries.",
    category: "National Economy & Banking"
  }
];

export const testimonialsList: Testimonial[] = [
  {
    id: "t-1",
    name: "Sunita Choudhary",
    examCleared: "RPSC RAS Exam",
    year: "2025",
    rank: "SDM Rank 12",
    text: "The Rajasthan Special notes curated by Genius Path are absolutely phenomenal. The daily answer writing evaluation under D.K. Sir changed my mains score card completely!",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200&h=200",
    rating: 5
  },
  {
    id: "t-2",
    name: "Vikram Singh Rathore",
    examCleared: "RAS - RPS Executive",
    year: "2025",
    rank: "DYSP Rank 29",
    text: "Coming from a rural background of Barmer, expensive offline coachings in Tonk were out of reach. Genius Path provided world-class pedagogy on my phone at extremely affordable rates.",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200&h=200",
    rating: 5
  },
  {
    id: "t-3",
    name: "Priyanka Sharma",
    examCleared: "RPSC School Lecturer",
    year: "2024",
    rank: "Hindi Rank 4",
    text: "The School Management section lectures and weekly mock test papers on educational psychology cleared my exam doubts thoroughly. I have fully recommended it to all fellow teaching aspirants.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200&h=200",
    rating: 5
  },
  {
    id: "t-4",
    name: "Ramesh Kumar Yadav",
    examCleared: "RSMSSB Patwari",
    year: "2025",
    rank: "Rank 15 (Tonk Division)",
    text: "Genius Path CET shield batches solved all math speed limitations for me. The performance analytics inside the student dashboard highlights precise weak topics to improve focus. Simply amazing!",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200",
    rating: 5
  }
];

export const mockTestsList: MockTest[] = [
  {
    id: "mt-1",
    title: "RAS Prelims Full Length Mock Test - 1",
    examCategory: "RPSC",
    questionsCount: 150,
    timeMinutes: 180,
    avgScore: "94.5 / 200"
  },
  {
    id: "mt-2",
    title: "RPSC School Lecturer Paper-I General GK Mini Test",
    examCategory: "RPSC",
    questionsCount: 75,
    timeMinutes: 90,
    avgScore: "82.1 / 150"
  },
  {
    id: "mt-3",
    title: "CET Graduation Level Full Syllabus Mock Test",
    examCategory: "RSMSSB",
    questionsCount: 150,
    timeMinutes: 180,
    avgScore: "172.4 / 300"
  },
  {
    id: "mt-4",
    title: "Patwari Complete Practice Exam - Mock 4",
    examCategory: "RSMSSB",
    questionsCount: 150,
    timeMinutes: 180,
    avgScore: "181.2 / 300"
  },
  {
    id: "mt-5",
    title: "Rajasthan General Knowledge & Current Affairs Special",
    examCategory: "State GK",
    questionsCount: 50,
    timeMinutes: 60,
    avgScore: "58.4 / 100"
  }
];

export const youtubeLessons: YouTubeLesson[] = [
  {
    id: "yt-1",
    title: "RAS Prelims Strategy: History + Polity Shortcut",
    description: "Best placed in Live Classes and course demo sections. Replace the URL with your own YouTube upload link.",
    youtubeUrl: "https://www.youtube.com/watch?v=YOUR_VIDEO_ID_1",
    duration: "18 mins",
    tag: "Strategy"
  },
  {
    id: "yt-2",
    title: "Rajasthan Geography Revision Map Session",
    description: "Useful as a study-material companion video for topic-wise learning.",
    youtubeUrl: "https://www.youtube.com/watch?v=YOUR_VIDEO_ID_2",
    duration: "24 mins",
    tag: "Revision"
  },
  {
    id: "yt-3",
    title: "Answer Writing Demo for Mains",
    description: "Ideal for the dashboard and course details pages because it shows how your coaching works.",
    youtubeUrl: "https://www.youtube.com/watch?v=YOUR_VIDEO_ID_3",
    duration: "31 mins",
    tag: "Mains"
  }
];
