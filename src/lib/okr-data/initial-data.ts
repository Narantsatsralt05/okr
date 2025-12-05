import type { Objective, Team, TeamMember } from "../okr-data"

export const quarters = [
  { id: "q1-2025", label: "Q1 2025", startDate: "2025-01-01", endDate: "2025-03-31" },
  { id: "q2-2025", label: "Q2 2025", startDate: "2025-04-01", endDate: "2025-06-30" },
  { id: "q3-2025", label: "Q3 2025", startDate: "2025-07-01", endDate: "2025-09-30" },
  { id: "q4-2025", label: "Q4 2025", startDate: "2025-10-01", endDate: "2025-12-31" },
]

export const teams: Team[] = [
  { id: "engineering", name: "Engineering", color: "bg-chart-1", members: [] },
  { id: "product", name: "Product", color: "bg-chart-2", members: [] },
  { id: "marketing", name: "Marketing", color: "bg-chart-3", members: [] },
  { id: "sales", name: "Sales", color: "bg-chart-5", members: [] },
]

export const teamMembers: TeamMember[] = [
  {
    id: "u1",
    name: "Alex Chen",
    role: "Engineering Lead",
    avatar: "/professional-asian-man.png",
    teamId: "engineering",
  },
  {
    id: "u2",
    name: "Sarah Miller",
    role: "Senior Engineer",
    avatar: "/professional-blonde-woman.png",
    teamId: "engineering",
  },
  { id: "u3", name: "James Wilson", role: "Product Manager", avatar: "/professional-man-suit.png", teamId: "product" },
  { id: "u4", name: "Emily Davis", role: "UX Designer", avatar: "/creative-woman-designer.png", teamId: "product" },
  {
    id: "u5",
    name: "Michael Brown",
    role: "Marketing Lead",
    avatar: "/professional-man-marketing.png",
    teamId: "marketing",
  },
  {
    id: "u6",
    name: "Lisa Johnson",
    role: "Sales Director",
    avatar: "/professional-woman-executive.png",
    teamId: "sales",
  },
]

export const initialObjectives: Objective[] = [
  {
    id: "obj-1",
    title: "Improve Platform Performance",
    description: "Enhance system reliability and speed to deliver better user experience",
    ownerId: "engineering",
    ownerType: "team",
    quarter: "q4-2025",
    status: "on-track",
    position: { x: 100, y: 80 },
    keyResults: [
      { id: "kr-1-1", title: "Reduce page load time", target: 2, current: 2.3, unit: "seconds" },
      { id: "kr-1-2", title: "Achieve uptime", target: 99.9, current: 99.7, unit: "%" },
      { id: "kr-1-3", title: "Reduce error rate", target: 0.1, current: 0.15, unit: "%" },
    ],
  },
  {
    id: "obj-2",
    title: "Launch New Product Features",
    description: "Ship key features to increase user engagement and retention",
    ownerId: "product",
    ownerType: "team",
    quarter: "q4-2025",
    status: "at-risk",
    position: { x: 500, y: 80 },
    keyResults: [
      { id: "kr-2-1", title: "Ship new dashboard", target: 100, current: 65, unit: "%" },
      { id: "kr-2-2", title: "User adoption rate", target: 80, current: 45, unit: "%" },
      { id: "kr-2-3", title: "Feature satisfaction score", target: 4.5, current: 4.2, unit: "/5" },
    ],
  },
  {
    id: "obj-3",
    title: "Expand Market Presence",
    description: "Grow brand awareness and market share in target segments",
    ownerId: "marketing",
    ownerType: "team",
    quarter: "q4-2025",
    status: "on-track",
    position: { x: 100, y: 400 },
    keyResults: [
      { id: "kr-3-1", title: "Increase website traffic", target: 50000, current: 42000, unit: "visitors" },
      { id: "kr-3-2", title: "Social media followers", target: 10000, current: 8500, unit: "followers" },
      { id: "kr-3-3", title: "Lead generation", target: 500, current: 380, unit: "leads" },
    ],
  },
  {
    id: "obj-4",
    title: "Exceed Revenue Targets",
    description: "Drive sales growth through strategic initiatives",
    ownerId: "sales",
    ownerType: "team",
    quarter: "q4-2025",
    status: "behind",
    position: { x: 500, y: 400 },
    keyResults: [
      { id: "kr-4-1", title: "Quarterly revenue", target: 2000000, current: 1200000, unit: "$" },
      { id: "kr-4-2", title: "New customers acquired", target: 50, current: 28, unit: "customers" },
      { id: "kr-4-3", title: "Customer retention rate", target: 95, current: 91, unit: "%" },
    ],
  },
  {
    id: "obj-5",
    title: "Master System Architecture",
    description: "Develop deep expertise in distributed systems",
    ownerId: "u1",
    ownerType: "individual",
    quarter: "q4-2025",
    status: "on-track",
    position: { x: 900, y: 80 },
    keyResults: [
      { id: "kr-5-1", title: "Complete certifications", target: 2, current: 1, unit: "certs" },
      { id: "kr-5-2", title: "Lead architecture reviews", target: 5, current: 4, unit: "reviews" },
      { id: "kr-5-3", title: "Mentor junior engineers", target: 3, current: 3, unit: "engineers" },
    ],
  },
  {
    id: "obj-6",
    title: "Drive Product Innovation",
    description: "Identify and validate new product opportunities",
    ownerId: "u3",
    ownerType: "individual",
    quarter: "q4-2025",
    status: "on-track",
    position: { x: 900, y: 400 },
    keyResults: [
      { id: "kr-6-1", title: "User interviews conducted", target: 30, current: 25, unit: "interviews" },
      { id: "kr-6-2", title: "Feature proposals approved", target: 5, current: 4, unit: "proposals" },
      { id: "kr-6-3", title: "A/B tests launched", target: 10, current: 8, unit: "tests" },
    ],
  },
]

