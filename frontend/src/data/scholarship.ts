
export interface Scholarship {
  id: number;
  title: string;
  description: string;
  state: string;
  classes: string[];
  institutions: string[];
  support: string[];
  eligibilityNote: string;
  isDemo: boolean;
}

export const scholarships: Scholarship[] = [
  {
    id: 1,
    title: "Education Support Sample A",
    description:
      "A demonstration opportunity for students seeking help with tuition expenses.",
    state: "Assam",
    classes: ["11", "12"],
    institutions: ["government"],
    support: ["tuition fees"],
    eligibilityNote:
      "Demonstration criteria only. Not a real scholarship.",
    isDemo: true
  },
  {
    id: 2,
    title: "Learning Resources Sample B",
    description:
      "A demonstration opportunity for students seeking help with books and learning materials.",
    state: "Assam",
    classes: ["9", "10", "11", "12"],
    institutions: ["government", "private"],
    support: ["books"],
    eligibilityNote:
      "Demonstration criteria only. Not a real scholarship.",
    isDemo: true
  },
  {
    id: 3,
    title: "Student Assistance Sample C",
    description:
      "A demonstration opportunity for students seeking general educational assistance.",
    state: "All India",
    classes: ["11", "12"],
    institutions: ["government", "private"],
    support: ["general educational expenses"],
    eligibilityNote:
      "Demonstration criteria only. Not a real scholarship.",
    isDemo: true
  }
];
