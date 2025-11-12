import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaDiscord, FaInstagram, FaLinkedin, FaGithub, } from 'react-icons/fa';
import { FiCopy } from 'react-icons/fi';

type SocialContact = {
  name: string;
  description: string;
  icon: ReactNode;
  link: string;
  copyValue?: string;
  copyLabel?: string;
};

const socialContacts: SocialContact[] = [
  {
    name: 'Email',
    description: 'I always check up on my email daily; this is my primary contact method',
    icon: <FaEnvelope className="text-4xl text-purple-400" />,
    link: 'mailto:selifanchanif@gmail.com',
    copyValue: 'selifanchanif@gmail.com',
    copyLabel: 'Copy email',
  },
  {
    name: 'Discord',
    description: 'I use this daily for multi purposes, add me if you need real-time conversation',
    icon: <FaDiscord className="text-4xl text-purple-400" />,
    link: 'https://discordapp.com/users/chanif_aja_15481', 
    copyValue: 'chanif_aja_15481',
    copyLabel: 'Copy handle',
  },
  {
    name: 'Instagram',
    description: 'My daily basis SNS (Social Networking Service), follow me to see my daily life!',
    icon: <FaInstagram className="text-4xl text-purple-400" />,
    link: 'https://www.instagram.com/chanif_aja/',
  },
  {
    name: 'LinkedIn',
    description: 'Learn more about my professional career background on LinkedIn',
    icon: <FaLinkedin className="text-4xl text-purple-400" />,
    link: 'https://www.linkedin.com/in/fikri-chanif-rosyadi/', 
  },
  {
    name: 'Github',
    description: 'Find all my personal public project source code and contributions here',
    icon: <FaGithub className="text-4xl text-purple-400" />,
    link: 'https://github.com/chanifselifan', 
  },
 
];

function Contact() {
  const [copiedChannel, setCopiedChannel] = useState<string | null>(null);
  const copyTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) {
        window.clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  const handleCopy = async (label: string, value: string) => {
    if (!navigator?.clipboard) {
      return;
    }
    try {
      await navigator.clipboard.writeText(value);
      setCopiedChannel(label);
      if (copyTimeoutRef.current) {
        window.clearTimeout(copyTimeoutRef.current);
      }
      copyTimeoutRef.current = window.setTimeout(() => setCopiedChannel(null), 2000);
    } catch (error) {
      console.error('Failed to copy contact info', error);
    }
  };
  return (
    <section id="contact" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-black/30 backdrop-blur-md py-16 px-4">
      <div className="relative z-10 w-full max-w-7xl px-8 py-20 flex flex-col lg:flex-row justify-between gap-10">
        
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex-1 flex flex-col justify-center text-center lg:text-left" // Tambahkan text-center untuk mobile
        >
          <h2 className="text-[60px] md:text-[100px] font-serif font-extrabold text-white leading-none">
            LET'S GET IN TOUCH
          </h2>
          <p className="mt-6 text-gray-300 text-base md:text-lg">
            Quickest replies happen on Discord when we iterate on playful interfaces; formal proposals feel right in email. Either way, I&apos;m committed to shipping immersive experiences people remember.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 justify-center lg:justify-start">
            <span className="px-4 py-2 text-xs tracking-[0.3em] uppercase rounded-full border border-white/20 text-white">
              Available · Remote
            </span>
            <span className="px-4 py-2 text-xs tracking-[0.3em] uppercase rounded-full border border-white/20 text-white">
              UTC+7
            </span>
          </div>
        </motion.div>

        {/* Bagian Kanan: Grid Ikon Sosial Media */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex-1 flex justify-center lg:justify-end" // Mengatur penempatan di kolom kanan
        >
          <div className="bg-gray-800/40 backdrop-blur-lg p-6 rounded-xl shadow-2xl w-full max-w-md grid grid-cols-1 md:grid-cols-2 gap-4"> {/* Padding dan gap diubah */}
            {socialContacts.map((contact, index) => (
              <a
                key={index}
                href={contact.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-start text-left p-3 rounded-lg bg-black/20 hover:bg-black/40 transition-colors duration-300 transform hover:scale-105" // Padding kartu dan opacity diubah
              >
                <div className="flex items-center w-full mb-2">
                  {contact.icon}
                  <h3 className="text-white text-base font-semibold ml-3 flex-grow">{contact.name}</h3> {/* text-base dan flex-grow */}
                  {/* Ikon panah (pastikan selalu di pojok kanan) */}
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-400 group-hover:text-white transition-colors flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </div>
                <p className="text-gray-300 text-xs">{contact.description}</p> {/* text-xs */}
                {contact.copyValue && (
                  <button
                    type="button"
                    onClick={event => {
                      event.preventDefault();
                      event.stopPropagation();
                      handleCopy(contact.name, contact.copyValue!);
                    }}
                    className="mt-3 inline-flex items-center gap-2 text-[11px] uppercase tracking-widest text-purple-200 hover:text-white transition-colors"
                  >
                    <FiCopy className="text-sm" />
                    {copiedChannel === contact.name ? 'Copied!' : contact.copyLabel ?? 'Copy'}
                  </button>
                )}
              </a>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      {/* Pindahkan footer ke luar flex container agar menempel di bawah section */}
      <footer className="w-full py-4 border-t border-white/10 text-center text-white text-sm opacity-70 mt-auto"> {/* mt-auto untuk mendorong ke bawah */}
        © {new Date().getFullYear()} fikri chanif. All rights reserved.
      </footer>
    </section>
  );
}

export default Contact;
