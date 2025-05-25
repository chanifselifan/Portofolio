import { motion } from 'framer-motion';
import { FiCpu, FiLayers, FiCloud, FiTool } from 'react-icons/fi';
import { FaFigma } from 'react-icons/fa'; // Only keep the used icon

interface Skill {
  name: string;
  level: number; // 0-1
  years: number;
  category: 'frontend' | 'backend' | 'cloud' | 'design' | 'utilities';
  tools: string[];
  projects: number;
}

const skills: Skill[] = [
  {
    name: 'Frontend Development',
    level: 0.98,
    years: 1.5,
    category: 'frontend',
    tools: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'JavaScript', 'Three.js'],
    projects: 3,
  },
  {
    name: 'Backend Development',
    level: 0.85,
    years: 1,
    category: 'backend',
    tools: ['Node.js', 'Express','MySQL', 'REST API', ],
    projects: 3,
  },
  {
    name: 'Cloud & DevOps',
    level: 0.8,
    years: 1.5,
    category: 'cloud',
    tools: ['Docker', 'Kubernetes', 'GCP', 'Vercel', 'GitHub Actions'],
    projects: 4,
  },
  {
    name: 'Design Tools',
    level: 0.75,
    years: 1,
    category: 'design',
    tools: ['Figma',  'UX Research'],
    projects: 1,
  },
  {
    name: 'Utilities',
    level: 0.7,
    years: 1,
    category: 'utilities',
    tools: ['VS Code', 'Postman', 'Lighthouse', 'Git', 'GitHub', 'npm'],
    projects: 4,
  },
];

export function SkillsShowcase() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-black/30 backdrop-blur-md">
      <h2 className="text-[60px] md:text-[100px] font-serif font-extrabold text-white leading-none text-center mb-16">
        SKILLS
      </h2>

      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {skills.map((skill, index) => (
          <SkillCard key={index} skill={skill} />
        ))}
      </div>
    </section>
  );
}

function SkillCard({ skill }: { skill: Skill }) {
  const categoryData = {
    frontend: { icon: <FiLayers />, color: 'from-pink-400 to-purple-500' },
    backend: { icon: <FiCpu />, color: 'from-blue-400 to-indigo-600' },
    cloud: { icon: <FiCloud />, color: 'from-yellow-400 to-orange-500' },
    design: { icon: <FaFigma />, color: 'from-red-400 to-pink-500' },
    utilities: { icon: <FiTool />, color: 'from-green-400 to-teal-500' },
  };

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="p-6 bg-gradient-to-br from-[#2a003f]/90 to-black/90 rounded-2xl shadow-lg border border-gray-700 transition-all duration-300"
    >
      <div className="flex items-center gap-4 mb-5">
        <div
          className={`p-4 rounded-xl bg-gradient-to-br ${categoryData[skill.category].color} text-white text-xl`}
        >
          {categoryData[skill.category].icon}
        </div>
        <div>
          <h3 className="text-2xl font-semibold text-white">{skill.name}</h3>
          <p className="text-sm text-gray-400">
            {skill.years} year{skill.years > 1 ? 's' : ''} experience, {skill.projects}+ projects
          </p>
        </div>
      </div>
      <div className="mb-4">
        <div className="relative w-full h-2 bg-gray-800 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${skill.level * 100}%` }}
            transition={{ duration: 1.2 }}
            className="h-full bg-gradient-to-r from-cyan-400 to-blue-500"
          />
        </div>
      </div>
      <ul className="text-sm text-gray-300 flex flex-wrap gap-2">
        {skill.tools.map((tool, i) => (
          <li
            key={i}
            className="px-2 py-1 bg-white/10 rounded-full border border-white/20"
          >
            {tool}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
