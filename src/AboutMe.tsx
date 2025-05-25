const AboutMarquee = () => {
  return (
    <section className="relative w-full overflow-hidden py-12 bg-black/30 backdrop-blur-md">
      <div className="whitespace-nowrap flex animate-marquee text-4xl font-extrabold text-white tracking-widest">
        <span className="mx-14">ABOUT ME — FULL STACK DEVELOPER — CODE LOVER — TECH ENTHUSIAST —</span>
        <span className="mx-14">ABOUT ME — FULL STACK DEVELOPER — CODE LOVER — TECH ENTHUSIAST —</span>
      </div>
    </section>
  );
};

function AboutMe() {
  return (
    <>
      <AboutMarquee />
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-black/30 backdrop-blur-md">
        <div className="relative z-10 bg-gradient-to-br from-purple-900/80 to-black/80 p-12 rounded-3xl shadow-2xl border border-purple-500/30 max-w-5xl w-full flex gap-12">
          {/* Profile Content */}
          <div className="flex-1">
            <h2 className="text-5xl font-bold mb-8 text-purple-300">Chanif</h2>
            <p className="text-purple-200 italic mb-8 text-lg">FULL STACK WEB DEVELOPER</p>
            
            <div className="mb-8">
              <h3 className="text-3xl font-semibold text-purple-300 mb-4">About</h3>
              <ul className="space-y-4">
                <li className="flex items-center">
                  <span>
                    A full-stack developer at heart, I'm captivated by the ever-evolving world of web development. This isn't just a profession for me; it's a passion fueled by the constant emergence of new technologies. Driven by an insatiable curiosity, I'm committed to a journey of continuous learning, dedicated to maximizing my skill set and harnessing the latest advancements to build innovative and impactful web experiences in the dynamic IT landscape.
                  </span>
                </li>
              </ul>
            </div>
            
            <div className="mb-8">
              <h3 className="text-3xl font-semibold text-purple-300 mb-4">Activities</h3>
              <div className="flex gap-4 flex-wrap">
                <span className="bg-purple-800/50 px-4 py-2 rounded-full text-base">Coding</span>
                <span className="bg-purple-800/50 px-4 py-2 rounded-full text-base">Gym</span>
                <span className="bg-purple-800/50 px-4 py-2 rounded-full text-base">Learning</span>
              </div>
            </div>
          </div>

          {/* Profile Image */}
          <div className="flex-shrink-0 w-64 h-64 rounded-full bg-purple-700/50 border-4 border-purple-500/30 shadow-lg overflow-hidden">
            <img
              src="/img/profile.jpg"
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>
    </>
  );
}

export default AboutMe;
