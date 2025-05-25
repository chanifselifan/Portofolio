import { motion } from "framer-motion";
import { GraduationCap, Laptop2 } from "lucide-react";

const timeline = [
  {
    title: "SMA Negeri 1 Wonosobo",
    description:
      "Graduated with a strong interest in technology and digital development.",
    date: "2022 - 2025",
    icon: <GraduationCap className="w-6 h-6 text-purple-400" />,
  },
  {
    title: "Full Stack Bootcamp",
    description:
      "Participated in a weekly bootcamp program focused on Full Stack web application development using modern technologies.",
    date: "December 2024 - May 2025",
    icon: <Laptop2 className="w-6 h-6 text-purple-400" />,
  },
];

function Education() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-black/30 backdrop-blur-md">
      <motion.h2
        className="text-[60px] md:text-[100px] font-serif font-extrabold text-white leading-none text-center mb-16"
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        EDUCATION
      </motion.h2>

      <div className="w-full max-w-3xl relative border-l-4 border-purple-700 pl-6 space-y-12">
        {timeline.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -75 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -left-10 top-1 w-10 h-10 bg-purple-900 rounded-full flex items-center justify-center ring-4 ring-purple-700">
              {item.icon}
            </div>
            <div className="bg-[#2a003f]/60 backdrop-blur-md p-6 rounded-xl shadow-lg">
              <h3 className="text-xl font-semibold text-purple-200">
                {item.title}
              </h3>
              <span className="text-sm text-purple-400">{item.date}</span>
              <p className="text-sm mt-2 text-gray-300">{item.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Education;
