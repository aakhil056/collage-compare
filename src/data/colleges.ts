export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
}

export interface Answer {
  author: string;
  text: string;
  date: string;
}

export interface Question {
  id: string;
  question: string;
  answers: Answer[];
}

export interface College {
  id: number;
  name: string;
  location: string;
  rating: number;
  fees: string;
  tuition: number; // numerical for filtering
  type: 'Public' | 'Private';
  acceptanceRate: string;
  acceptanceRateNum: number;
  placement: string;
  image: string;
  description: string;
  courses: string[];
  admissionCriteria: {
    minGPA: number;
    minSAT: number;
    minACT: number;
  };
  reviews: Review[];
  discussions: Question[];
}

export const colleges: College[] = [
  {
    id: 1,
    name: "Massachusetts Institute of Technology",
    location: "Cambridge, USA",
    rating: 4.9,
    fees: "$55,000 / year",
    tuition: 55000,
    type: "Private",
    acceptanceRate: "7%",
    acceptanceRateNum: 7,
    placement: "98%",
    image: "https://images.unsplash.com/photo-1576085898323-218337e3e43c?auto=format&fit=crop&w=1200&q=80",
    description: "The Massachusetts Institute of Technology is a world-class institution known for engineering, computation, and pioneering scientific discoveries.",
    courses: ["Computer Science", "Electrical Engineering", "Physics", "Mechanical Engineering", "Mathematics"],
    admissionCriteria: { minGPA: 3.9, minSAT: 1520, minACT: 34 },
    reviews: [
      { id: "r1", author: "Alex Chen", rating: 5, text: "Unbelievable academic rigor and access to brilliant professors. Truly life-changing.", date: "2026-03-12" },
      { id: "r2", author: "Sarah Jenkins", rating: 4.8, text: "Collaborative, creative, but very stressful. Wouldn't trade the experience for anything.", date: "2026-04-18" }
    ],
    discussions: [
      {
        id: "q1",
        question: "How competitive is the computer science program to get into once you are admitted?",
        answers: [
          { author: "Josh L.", text: "MIT does not admit by major! Once you are in, you can declare CS with no additional GPA cutoffs.", date: "2026-05-01" }
        ]
      }
    ]
  },
  {
    id: 2,
    name: "Stanford University",
    location: "California, USA",
    rating: 4.8,
    fees: "$58,000 / year",
    tuition: 58000,
    type: "Private",
    acceptanceRate: "5%",
    acceptanceRateNum: 5,
    placement: "97%",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=80",
    description: "Stanford University is located in the heart of Silicon Valley, blending top-tier academics with entrepreneurship and a beautiful campus environment.",
    courses: ["Computer Science", "Bioengineering", "Symbolic Systems", "Economics", "Product Design"],
    admissionCriteria: { minGPA: 3.9, minSAT: 1485, minACT: 33 },
    reviews: [
      { id: "r1", author: "Devon M.", rating: 5, text: "Silicon valley's launchpad. The ecosystem is unmatched for startups.", date: "2026-02-14" }
    ],
    discussions: [
      {
        id: "q1",
        question: "Is financial aid good for international students?",
        answers: [
          { author: "Maria S.", text: "Stanford is need-aware for international admissions, but if admitted, they fully meet demonstrated need.", date: "2026-05-10" }
        ]
      }
    ]
  },
  {
    id: 3,
    name: "Harvard University",
    location: "Massachusetts, USA",
    rating: 4.9,
    fees: "$57,000 / year",
    tuition: 57000,
    type: "Private",
    acceptanceRate: "4%",
    acceptanceRateNum: 4,
    placement: "99%",
    image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80",
    description: "Harvard University is the oldest institution of higher learning in the US, combining centuries of tradition with global academic leadership.",
    courses: ["Economics", "Government & Politics", "Computer Science", "History", "Neurobiology"],
    admissionCriteria: { minGPA: 4.0, minSAT: 1500, minACT: 34 },
    reviews: [
      { id: "r1", author: "Elena R.", rating: 5, text: "The network you build here is your greatest asset. Exceptional undergraduate teaching.", date: "2026-05-22" }
    ],
    discussions: [
      {
        id: "q1",
        question: "Is there a good balance between academic life and social clubs?",
        answers: [
          { author: "Kyle T.", text: "Yes! The house system makes it very easy to find community and participate in social activities.", date: "2026-05-29" }
        ]
      }
    ]
  },
  {
    id: 4,
    name: "University of California, Berkeley",
    location: "Berkeley, USA",
    rating: 4.7,
    fees: "$14,000 / year",
    tuition: 14000,
    type: "Public",
    acceptanceRate: "14%",
    acceptanceRateNum: 14,
    placement: "92%",
    image: "https://images.unsplash.com/photo-1592280771190-3e2e4d571952?auto=format&fit=crop&w=1200&q=80",
    description: "UC Berkeley is the premier public research university, leading in political activism, groundbreaking scientific innovations, and academic diversity.",
    courses: ["Computer Science", "Data Science", "Economics", "Molecular Biology", "Mechanical Engineering"],
    admissionCriteria: { minGPA: 3.75, minSAT: 1380, minACT: 30 },
    reviews: [
      { id: "r1", author: "Marcus Aurelius", rating: 4.5, text: "Excellent programs but classes are huge. You have to be self-motivated to succeed here.", date: "2026-04-03" }
    ],
    discussions: [
      {
        id: "q1",
        question: "How hard is it to declare the L&S Computer Science major?",
        answers: [
          { author: "Jenna H.", text: "Under the new policy, if you are admitted directly, it is guaranteed. Otherwise, changing into it is very selective.", date: "2026-06-01" }
        ]
      }
    ]
  },
  {
    id: 5,
    name: "New York University",
    location: "New York, USA",
    rating: 4.5,
    fees: "$58,000 / year",
    tuition: 58000,
    type: "Private",
    acceptanceRate: "12%",
    acceptanceRateNum: 12,
    placement: "90%",
    image: "https://images.unsplash.com/photo-1492538368677-f6e0afe31dcc?auto=format&fit=crop&w=1200&q=80",
    description: "NYU integrates campus life right into Manhattan's Greenwich Village, offering an open-border academic hub with strong arts, business, and global networks.",
    courses: ["Finance (Stern)", "Tisch Film & TV", "Psychology", "Journalism", "Economics"],
    admissionCriteria: { minGPA: 3.65, minSAT: 1360, minACT: 29 },
    reviews: [
      { id: "r1", author: "Leo D.", rating: 4.4, text: "Manhattan is your campus. Tisch film program is legendary, Stern is an incredible gateway to Wall Street.", date: "2026-01-20" }
    ],
    discussions: [
      {
        id: "q1",
        question: "Are dorms expensive at NYU?",
        answers: [
          { author: "Emily P.", text: "Yes, housing in NYC is generally very expensive. Many students move off-campus after freshman year.", date: "2026-05-15" }
        ]
      }
    ]
  },
  {
    id: 6,
    name: "California Institute of Technology",
    location: "Pasadena, USA",
    rating: 4.8,
    fees: "$60,000 / year",
    tuition: 60000,
    type: "Private",
    acceptanceRate: "4%",
    acceptanceRateNum: 4,
    placement: "95%",
    image: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=1200&q=80",
    description: "Caltech is an intimate, highly selective science and engineering institute carrying out research and education at the frontiers of technology.",
    courses: ["Astrophysics", "Mechanical Engineering", "Chemical Engineering", "Computer Science", "Bioengineering"],
    admissionCriteria: { minGPA: 3.95, minSAT: 1530, minACT: 35 },
    reviews: [
      { id: "r1", author: "Richard F.", rating: 4.9, text: "Very small class sizes. The Honor Code creates a trusting environment.", date: "2026-05-12" }
    ],
    discussions: [
      {
        id: "q1",
        question: "What is the undergraduate student body size?",
        answers: [
          { author: "Dave G.", text: "It is extremely small, usually around 950 undergraduates total! Everyone knows everyone.", date: "2026-05-20" }
        ]
      }
    ]
  },
  {
    id: 7,
    name: "Columbia University",
    location: "New York, USA",
    rating: 4.7,
    fees: "$63,000 / year",
    tuition: 63000,
    type: "Private",
    acceptanceRate: "5%",
    acceptanceRateNum: 5,
    placement: "93%",
    image: "https://images.unsplash.com/photo-1627556592933-ffe99c1cd9eb?auto=format&fit=crop&w=1200&q=80",
    description: "Columbia University is an Ivy League campus in Morningside Heights, Manhattan, famous for its rigorous Core Curriculum and global civic engagement.",
    courses: ["Political Science", "Economics", "Computer Science", "English Literature", "History"],
    admissionCriteria: { minGPA: 3.85, minSAT: 1470, minACT: 32 },
    reviews: [
      { id: "r1", author: "Jane W.", rating: 4.6, text: "The Core Curriculum is tough but gives you a fantastic intellectual foundation. Location is perfect.", date: "2026-04-29" }
    ],
    discussions: [
      {
        id: "q1",
        question: "Is the Core Curriculum standard for engineering majors too?",
        answers: [
          { author: "Mark A.", text: "Engineering (SEAS) students take a modified, lighter version of the Core Curriculum.", date: "2026-05-14" }
        ]
      }
    ]
  },
  {
    id: 8,
    name: "Yale University",
    location: "New Haven, USA",
    rating: 4.8,
    fees: "$59,000 / year",
    tuition: 59000,
    type: "Private",
    acceptanceRate: "5%",
    acceptanceRateNum: 5,
    placement: "96%",
    image: "https://images.unsplash.com/photo-1592280771190-3e2e4d571952?auto=format&fit=crop&w=1200&q=80",
    description: "Yale University is famous for its Gothic campus, residential college system, and exceptional programs in humanities, arts, and sciences.",
    courses: ["History", "English Literature", "Economics", "Global Affairs", "Cognitive Science"],
    admissionCriteria: { minGPA: 3.9, minSAT: 1490, minACT: 33 },
    reviews: [
      { id: "r1", author: "Caleb S.", rating: 5, text: "Residential college system builds a wonderful family-like environment instantly. Professors are very accessible.", date: "2026-03-24" }
    ],
    discussions: [
      {
        id: "q1",
        question: "How are the residential colleges assigned?",
        answers: [
          { author: "Tina L.", text: "You are assigned randomly before freshman year, and you stay associated with that college for your four years.", date: "2026-05-02" }
        ]
      }
    ]
  },
  {
    id: 9,
    name: "Princeton University",
    location: "Princeton, USA",
    rating: 4.9,
    fees: "$56,000 / year",
    tuition: 56000,
    type: "Private",
    acceptanceRate: "5%",
    acceptanceRateNum: 5,
    placement: "98%",
    image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80",
    description: "Princeton University emphasizes undergraduate education, requiring a Senior Thesis of all graduates and boasting world-class research facilities.",
    courses: ["Public Policy", "Computer Science", "Operations Research", "Economics", "History"],
    admissionCriteria: { minGPA: 3.95, minSAT: 1510, minACT: 34 },
    reviews: [
      { id: "r1", author: "Danielle V.", rating: 5, text: "Undergraduate focus is real. You write a senior thesis which is a lot of work but extremely rewarding.", date: "2026-05-09" }
    ],
    discussions: [
      {
        id: "q1",
        question: "Is there a greek life system on campus?",
        answers: [
          { author: "Ethan K.", text: "Princeton does not recognize fraternities or sororities. Instead, social life is centered around Eating Clubs.", date: "2026-05-18" }
        ]
      }
    ]
  }
];

export default colleges;
