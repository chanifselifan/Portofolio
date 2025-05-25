import { motion } from 'framer-motion';

const projects = [
  {
    title: 'To do List',
    description: 'platform to support your daily activities ang productivity',
    tags: ['React', 'JavaScript', 'Tailwind',],
    image: '/img/to-do-list.png', // Perhatikan path yang dimulai dengan '/'
  },
  {
    title: 'Vidio Belajar',
    description: 'displays the user interface for the interactive learning video platform',
    tags: ['React', 'JavaScript', 'Tailwind','Node.js', 'Express', 'MySQL','REST API' ],
    image: '/img/vidiobelajar.png', // Perhatikan path yang dimulai dengan '/'
  },
  {
    title: 'Icy City',
    description: ' place to find the perfect ice cream for you',
    tags: ['React', 'Framer Motion', 'Tailwind', 'TypeScript'],
    image: '/img/icy-city.png', // Perhatikan path yang dimulai dengan '/'
  },
];

function Projects() {
  return (
    <section id="projects" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-black/30 backdrop-blur-md py-16">
      <h2 className="text-[60px] md:text-[100px] font-serif font-extrabold text-white leading-none text-center mb-16">
        PROJECTS ;
      </h2>

      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-4 md:px-8">
        {projects.map((project, index) => (
          // Pastikan properti yang dilewatkan cocok dengan yang diharapkan oleh ProjectCard
          <ProjectCard key={index} {...project} />
        ))}
      </div>
    </section>
  );
}

// Perbaiki interface prop:
// - images seharusnya image (karena Anda menggunakan 'image' di objek projects)
// - imageUrl dihilangkan karena tidak lagi digunakan.
function ProjectCard({ title, description, tags, image }: { title: string; description: string; tags: string[]; image?: string }) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="bg-gradient-to-br from-purple-800/40 to-black/40 backdrop-blur-lg p-6 rounded-xl shadow-lg transform transition-all duration-300 hover:shadow-2xl"
    >
      <div className="w-full h-40 rounded-lg overflow-hidden mb-4">
        {image ? ( // Gunakan 'image' di sini
          <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-300 hover:scale-105" />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-purple-700 to-black flex items-center justify-center text-gray-400 text-lg">
            No Image Available
          </div>
        )}
      </div>
      <h3 className="text-xl font-semibold text-purple-300 mb-2">{title}</h3>
      <p className="text-sm text-gray-300 mb-4">{description}</p>
      <div className="flex gap-2 flex-wrap">
        {tags.map((tag, index) => (
          <span
            key={index}
            className="bg-purple-800/50 px-3 py-1 rounded-full text-xs text-purple-300 font-medium"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default Projects;