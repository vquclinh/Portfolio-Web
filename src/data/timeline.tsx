import { awards, paperRecords, researchSources, type SourceCollection } from "./references";

export type TimelineEvent = {
  id: string;
  date: string;
  description: string | string[];
  details?: string[];
  highlight?: boolean;
  sources?: SourceCollection;
  program?: string;
};

export const timelineEvents: TimelineEvent[] = [
  {
    id: "t16",
    date: "21/11/2026",
    description: "Awarded the 2026 Special Power On Scholarship",
  },
  {
    id: "t14",
    program: paperRecords.clueScope.program,
    date: "20/10/2026",
    description: "ClueScope accepted for the 33rd International Conference on Multimedia Modeling 2027 (MMM 2027)",
    highlight: true,
  },
  {
    id: "t13",
    sources: researchSources.edgar,
    date: "19/10/2026",
    description: "EDGAR accepted for the 15th International Symposium on Information and Communication Technology 2026 (SoICT 2026)",
    highlight: true,
  },
  {
    id: "t12",
    sources: awards.aiChallenge.sources,
    date: "17/10/2026",
    description: `${awards.aiChallenge.result} — AI Challenge HCMC 2026 (Division A, team APCS ⊕ CNTN)`,
    details: ["Awarded by the Ho Chi Minh City Department of Science and Technology"],
    highlight: true,
  },
  {
    id: "t15",
    date: "12/10/2026",
    description: "Submitted paper to ACL Rolling Review - October 2026",
  },
  {
    id: "t11",
    sources: researchSources.coverKbc,
    date: "01/09/2026",
    description: [
      "Top 10 - AKBC Shared Task 2026",
      "COVER-KBC accepted for the AKBC Workshop @ EMNLP 2026",
    ],
    highlight: true,
  },
  {
    id: "t10",
    date: "05/08/2026",
    description: "Top 30 - Track 2 Viettel AI Race",
  },
  {
    id: "t7",
    sources: awards.hackaithon.sources,
    highlight: true,
    date: "23/07/2026",
    description: `${awards.hackaithon.result} — Vietnamese Student HackAIthon 2026 (Category C)`,
    details: ["Awarded by the Vietnam Student Association"],
  },
  {
    id: "t8",
    date: "05/2026",
    description: "Participated in GDGs On Campus - Hackathon Vietnam 2026",
  },
  {
    id: "t6",
    date: "09/2025",
    description: "Began studying Advanced Program in Computer Science at University of Science - VNU",
  },
  {
    id: "t17",
    date: "30/08/2024",
    description:
      "Awarded the 2024 Vallet Scholarship by Rencontres du Vietnam in recognition of outstanding academic and research excellence.",
  },
  {
    id: "t5",
    date: "03/2024",
    description: "Third Prize — National Mathematics Gifted Student Competition",
    details: ["Awarded by the Ministry of Education and Training of Vietnam"],
  },
  {
    id: "t4",
    date: "05/2023",
    description: "Bronze Medal — Vietnam Mathematical Olympiad for Students",
    details: ["Awarded by the Vietnam Institute for Advanced Study in Mathematics (VIASM)"],
  },
  {
    id: "t3",
    date: "07/2022",
    description: "Silver Medal — Coastal and Red River Delta Mathematical Olympiad",
    details: ["Awarded by the Coastal and Red River Delta Specialized High Schools Association"],
  },
  {
    id: "t2",
    date: "05/2022",
    description: "Consolation Prize — Vietnam Mathematical Olympiad for Students",
    details: ["Awarded by the Vietnam Institute for Advanced Study in Mathematics (VIASM)"],
  },
  {
    id: "t1",
    date: "09/2021",
    description: "Admitted to the Mathematics Gifted Class at Le Khiet High School for the Gifted - Quang Ngai",
  },
];
