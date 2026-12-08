import { BrainCircuit, Braces, Database, PanelsTopLeft, Wrench } from 'lucide-react'

export const skills = [
  { name: 'Backend', icon: Braces, items: ['Node.js', 'Express.js', 'C#', 'ASP.NET Core MVC', 'Python', 'REST API'] },
  { name: 'Database', icon: Database, items: ['MySQL', 'Microsoft SQL Server', 'MongoDB'] },
  { name: 'Frontend', icon: PanelsTopLeft, items: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS', 'Bootstrap'] },
  { name: 'Cloud & Tools', icon: Wrench, items: ['Git', 'GitHub', 'Azure', 'Vercel', 'Railway', 'Postman'] },
  { name: 'AI & Machine Learning', icon: BrainCircuit, items: ['Python', 'Scikit-learn', 'XGBoost', 'Time Series Forecasting'] },
] as const
