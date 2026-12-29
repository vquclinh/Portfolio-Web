// A row can hold several language editions of the same story.
export type SourceLink = {
  href: string;
  language?: "en" | "vi" | "fr";
};

export type SourceRow = {
  label: string;
  note: string;
  links: SourceLink[];
};

export type SourceCollection = {
  title: string;
  subtitle: string;
  groups: { label: string; rows: SourceRow[] }[];
};

export type Award = {
  result: string;
  context: string;
  sources: SourceCollection;
};

export const awards = {
  aiChallenge: {
    result: "Third Prize",
    context: "Team APCS ⊕ CNTN · 4th in Division A",
    sources: {
      title: "AI Challenge HCMC 2026",
      subtitle: "Third Prize · Division A · APCS ⊕ CNTN",
      groups: [
        {
          label: "University",
          rows: [
            {
              label: "FIT-HCMUS",
              note: "Team members and final ranking",
              links: [{ language: "vi", href: "https://www.fit.hcmus.edu.vn/tin-tuc/d/sinh-vien-khoa-cong-nghe-thong-tin-fithcmus-ghi-dau-an-tai-ai-challenge-2026" }],
            },
            {
              label: "VNU-HCM",
              note: "Results across the university",
              links: [{ language: "vi", href: "https://vnuhcm.edu.vn/bai-viet/cac-doi-thi-dhqg-hcm-dat-34-giai-tai-hoi-thi-thu-thach-tri-tue-nhan-tao-tp-hcm-nam-2026" }],
            },
          ],
        },
        {
          label: "Organizer",
          rows: [
            {
              label: "HCMC Department of Science and Technology",
              note: "Award ceremony and team results",
              links: [{ language: "vi", href: "https://dost.hochiminhcity.gov.vn/chuyen-doi-so/ai-challenge-2026-vinh-danh-52-doi-thi-xuat-sac-mo-huong-ung-dung-va-thuong-mai-ho-cac-giai-phap-ai/" }],
            },
          ],
        },
      ],
    },
  },
  hackaithon: {
    result: "Third Prize",
    context: "Category C · Innovator",
    sources: {
      title: "Vietnamese Student HackAIthon 2026",
      subtitle: "Third Prize · Category C · Innovator",
      groups: [
        {
          label: "Official results",
          rows: [
            {
              label: "Vietnamese Student HackAIthon",
              note: "Category C · Final round",
              links: [{ language: "vi", href: "https://hackaithon.vsds.vn/ket-qua-bang-c-vong-3.html" }],
            },
          ],
        },
        {
          label: "Press coverage",
          rows: [
            {
              label: "VietNamNet",
              note: "International participation and winners",
              links: [
                { language: "en", href: "https://vietnamnet.vn/en/students-from-over-20-global-universities-join-vietnam-ai-hackathon-2538734.html" },
                { language: "vi", href: "https://vietnamnet.vn/hon-20-truong-dai-hoc-tren-the-gioi-tham-gia-vietnamese-student-hackaithon-2026-2538572.html" },
              ],
            },
            {
              label: "Vietnam News Agency",
              note: "Chính sách và Cuộc sống",
              links: [{ language: "vi", href: "https://chinhsachcuocsong.vnanet.vn/trao-giai-cho-nhung-sang-tao-bang-ai-cua-hoc-sinh-sinh-vien/91840.html" }],
            },
          ],
        },
        {
          label: "Reprints & archives",
          rows: [
            {
              label: "Vietnam.vn",
              note: "VietNamNet reprint",
              links: [
                { language: "en", href: "https://www.vietnam.vn/en/hon-20-truong-dai-hoc-tren-the-gioi-tham-gia-vietnamese-student-hackaithon-2026" },
                { language: "vi", href: "https://www.vietnam.vn/hon-20-truong-dai-hoc-tren-the-gioi-tham-gia-vietnamese-student-hackaithon-2026" },
                { language: "fr", href: "https://www.vietnam.vn/fr/hon-20-truong-dai-hoc-tren-the-gioi-tham-gia-vietnamese-student-hackaithon-2026" },
              ],
            },
            {
              label: "Thông Tin Trực Tuyến",
              note: "VietNamNet reprint",
              links: [{ language: "vi", href: "https://thongtintructuyen.net/hon-20-truong-dai-hoc-tren-the-gioi-tham-gia-vietnamese-student-hackaithon-2026-293202.html" }],
            },
            {
              label: "FIT-HCMUS announcement",
              note: "Archived by School and College Listings",
              links: [{ language: "vi", href: "https://www.schoolandcollegelistings.com/VN/Ho-Chi-Minh-City/224067755331/Information-Technology---HCMUS#:~:text=V%C3%95%20QU%E1%BB%90C%20LINH%20%C4%90%E1%BA%A0T%20GI%E1%BA%A2I%20BA%20VIETNAMESE%20STUDENT%20HACKAITHON%202026" }],
            },
          ],
        },
      ],
    },
  },
} satisfies Record<string, Award>;

// Add a proceedings URL when a paper is published. Keep the program for Timeline.
type PaperRecord = {
  proceedings?: string;
  program?: string;
  fallback?: string;
};

export type PublicationLink = {
  label: "Proceedings" | "Program";
  href: string;
};

export function publicationLink(record: PaperRecord): PublicationLink | undefined {
  const proceedings = record.proceedings?.trim();
  if (proceedings) return { label: "Proceedings", href: proceedings };

  const program = record.program?.trim() || record.fallback?.trim();
  return program ? { label: "Program", href: program } : undefined;
}

export const paperRecords = {
  clueScope: {
    program: "https://mmm2027.net/programme.html#:~:text=ClueScope",
  },
  coverKbc: {
    program: "https://www.akbc.ws/2026/#:~:text=COVER-KBC",
    proceedings: "https://aclanthology.org/2026.akbc-1.37/",
  },
  edgar: {
    program: "https://easychair.org/smart-program/SOICT2026/2026-12-04.html#:~:text=EDGAR",
    fallback: "https://easychair.org/smart-slide/slide/TQV6",
  },
} satisfies Record<string, PaperRecord>;

export const researchSources = {
  coverKbc: {
    title: "COVER-KBC",
    subtitle: "AKBC Shared Task · EMNLP 2026",
    groups: [
      {
        label: "Workshop",
        rows: [
          {
            label: "Final leaderboard",
            note: "10th place · vquclinh · PDF",
            links: [{ href: "https://www.akbc.ws/2026/AKBC%20Shared%20Task%202026%20Final%20Leaderboard.pdf" }],
          },
          {
            label: "AKBC 2026",
            note: "Shared task papers and program",
            links: [{ href: paperRecords.coverKbc.program }],
          },
        ],
      },
      {
        label: "Research",
        rows: [
          { label: "ACL Anthology", note: "Published paper", links: [{ href: paperRecords.coverKbc.proceedings }] },
          { label: "DOI", note: "10.18653/2026.akbc-1.37", links: [{ href: "https://doi.org/10.18653/2026.akbc-1.37" }] },
          { label: "GitHub", note: "Source code", links: [{ href: "https://github.com/vquclinh/cover-kbc" }] },
        ],
      },
    ],
  },
  edgar: {
    title: "EDGAR",
    subtitle: "SoICT 2026 · December 4",
    groups: [
      {
        label: "Conference",
        rows: [
          { label: "Program", note: "Session schedule", links: [{ href: paperRecords.edgar.program }] },
          { label: "EasyChair", note: "EDGAR abstract and presentation", links: [{ href: paperRecords.edgar.fallback }] },
          { label: "Quoc-Linh Vo", note: "Conference author profile", links: [{ href: "https://easychair.org/smart-program/SOICT2026/person215.html" }] },
        ],
      },
    ],
  },
} satisfies Record<string, SourceCollection>;
