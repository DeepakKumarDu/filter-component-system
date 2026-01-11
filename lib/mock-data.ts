import type { Employee } from "./types"

const firstNames = [
  "John",
  "Sarah",
  "Michael",
  "Emily",
  "David",
  "Jessica",
  "James",
  "Lisa",
  "Robert",
  "Mary",
  "Richard",
  "Jennifer",
  "Charles",
  "Linda",
  "Daniel",
  "Barbara",
  "Matthew",
  "Patricia",
  "Anthony",
  "Susan",
  "Mark",
  "Jessica",
  "Donald",
  "Karen",
  "Steven",
  "Nancy",
  "Paul",
  "Betty",
  "Andrew",
  "Margaret",
]

const lastNames = [
  "Smith",
  "Johnson",
  "Williams",
  "Brown",
  "Jones",
  "Garcia",
  "Miller",
  "Davis",
  "Rodriguez",
  "Martinez",
  "Hernandez",
  "Lopez",
  "Taylor",
  "Anderson",
  "Thomas",
  "Moore",
  "Jackson",
  "Martin",
  "Lee",
  "Perez",
]

const departments = ["Engineering", "Sales", "Marketing", "HR", "Finance", "Operations", "Product"]
const roles = [
  "Senior Developer",
  "Junior Developer",
  "Architect",
  "Product Manager",
  "Designer",
  "QA Engineer",
  "Data Scientist",
  "Sales Manager",
  "Account Executive",
  "Marketing Manager",
  "HR Manager",
  "Financial Analyst",
  "Operations Manager",
]

const cities = ["San Francisco", "New York", "Los Angeles", "Chicago", "Seattle", "Denver", "Boston", "Austin"]
const states = ["CA", "NY", "LA", "IL", "WA", "CO", "MA", "TX"]

const skills = [
  "React",
  "TypeScript",
  "Node.js",
  "GraphQL",
  "Python",
  "Java",
  "AWS",
  "Docker",
  "Kubernetes",
  "SQL",
  "MongoDB",
  "Redis",
  "Vue",
  "Angular",
  "C++",
  "Go",
  "Rust",
  "Machine Learning",
  "Data Analysis",
]

function getRandomElement<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)]
}

function getRandomNumber(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function getRandomDate(startYear: number, endYear: number): string {
  const start = new Date(startYear, 0, 1)
  const end = new Date(endYear, 11, 31)
  const randomDate = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()))
  return randomDate.toISOString().split("T")[0]
}

function getRandomSkills(): string[] {
  const count = getRandomNumber(2, 5)
  const selected = new Set<string>()
  while (selected.size < count) {
    selected.add(getRandomElement(skills))
  }
  return Array.from(selected)
}

export function generateMockEmployees(): Employee[] {
  const employees: Employee[] = []

  for (let i = 1; i <= 50; i++) {
    const firstName = getRandomElement(firstNames)
    const lastName = getRandomElement(lastNames)
    const joinYear = getRandomNumber(2019, 2024)
    const lastReviewYear = 2024

    employees.push({
      id: i,
      name: `${firstName} ${lastName}`,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@company.com`,
      department: getRandomElement(departments),
      role: getRandomElement(roles),
      salary: getRandomNumber(60000, 150000),
      joinDate: getRandomDate(joinYear, joinYear),
      isActive: Math.random() > 0.1,
      skills: getRandomSkills(),
      address: {
        city: getRandomElement(cities),
        state: getRandomElement(states),
        country: "USA",
      },
      projects: getRandomNumber(1, 8),
      lastReview: getRandomDate(lastReviewYear, lastReviewYear),
      performanceRating: Math.round((Math.random() * 2 + 3.5) * 10) / 10, // 3.5 to 5.5
    })
  }

  return employees
}
