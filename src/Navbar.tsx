
import { FaInstagram, FaLinkedin, FaGithub } from 'react-icons/fa';

const Navbar = () => {



  const scrollToSection = (id: string) => {
    const section = document.querySelector(`#${id}`);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-md border-b border-white/10">
      {/* Kontainer utama Navbar. */}
      {/* max-w-7xl mx-auto: Membatasi lebar dan memusatkan Navbar di layar besar. */}
      {/* px-4: Padding horizontal default 4 unit (16px) di kiri dan kanan. */}
      {/* Jika masih terasa ada gap di kiri, coba ganti ini menjadi px-0 atau px-2. */}
      {/* py-4: Padding vertikal default 4 unit. */}
      {/* flex items-center: Menggunakan flexbox untuk menyusun item secara horizontal dan memusatkannya secara vertikal. */}
      {/* justify-between: Ini akan membuat elemen paling kiri (logo + navigasi) dan elemen paling kanan (ikon sosial) terpisah. */}
      <div className=" mx-auto  py-3 flex items-center justify-between">

        {/* Grup Kiri: Logo, Title, dan Navigation Links */}
        {/* Ini adalah div pembungkus untuk semua elemen di sisi kiri yang akan berdekatan. */}
        {/* flex items-center: Menjadikannya flex container agar anak-anaknya sejajar. */}
        {/* gap-6: Memberikan jarak 6 unit (24px) antara div logo/title dan ul navigasi. */}
        {/* Kamu bisa ubah ini (misal gap-4, gap-5) untuk menyesuaikan kerapatan. */}
        <div className="flex items-center gap-6">

          {/* Div untuk Logo "Chanif" dan "Fullstack Developer" dengan garis vertikal. */}
          {/* flex items-center: Menjadikannya flex container. */}
          {/* gap-2: Jarak 2 unit (8px) antara "Chanif" dan "Fullstack Developer". */}
          {/* flex-shrink-0: Mencegah elemen ini menyusut jika ada terlalu banyak konten lain. */}
          {/* border-l border-white/20: Menambahkan garis vertikal di sebelah kiri. Sesuaikan warna dan opacity. */}
          {/* pl-4: Padding kiri 4 unit (16px) setelah garis. Ini adalah jarak antara tepi Navbar dan tulisan "Chanif". */}
          {/* ml-1 atau ml-2: Memberi sedikit margin dari tepi kontainer utama (jika px-0 digunakan di kontainer utama). */}
          <div className="flex items-center gap-2 flex-shrink-0 border-l border-white/20 pl-4">
            <span className="text-3xl font-bold text-white">Chanif</span>
            {/* hidden sm:block: Sembunyikan 'Fullstack Developer' di layar sangat kecil, */}
            {/* tampilkan di layar 'sm' (640px) dan di atasnya. */}
            <span className="text-sm text-gray-400 hidden sm:block">Fullstack Developer</span>
          </div>

          {/* Daftar Navigasi Links (Projects, Profile, Contact). */}
          {/* hidden md:flex: Sembunyikan di layar kecil, tampilkan sebagai flex di layar 'md' (768px) dan di atasnya. */}
          {/* gap-8: Jarak 8 unit (32px) antar link navigasi. Sesuaikan jika terlalu lebar/sempit. */}
          <ul className="hidden md:flex items-center gap-8 text-white font-medium ">
            <li
              className="hover:text-purple-400 transition cursor-pointer"
              onClick={() => scrollToSection('projects')}
            >
              Projects
            </li>
            <li
              className="hover:text-purple-400 transition cursor-pointer"
              onClick={() => scrollToSection('aboutme')}
            >
              Profile
            </li>
            <li
              className="hover:text-purple-400 transition cursor-pointer"
              onClick={() => scrollToSection('contact')}
            >
              Contact
            </li>
          </ul>
        </div>

        {/* Bagian Kanan: Dark Mode Toggle dan Social Icons */}
        {/* flex items-center: Menjadikannya flex container. */}
        {/* gap-4: Jarak 4 unit (16px) antar ikon dan tombol. Sesuaikan jika perlu. */}
        {/* flex-shrink-0: Mencegah elemen ini menyusut. */}
        <div className="flex items-center gap-4 flex-shrink-0">
         

          {/* Ikon Sosial */}
          <a
            href="https://www.instagram.com/chanif_aja/?next=%2F"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-purple-400 transition"
          >
            <FaInstagram size={20} />
          </a>
          <a
            href="https://www.linkedin.com/in/fikri-chanif-rosyadi/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-purple-400 transition"
          >
            <FaLinkedin size={20} />
          </a>
          <a
            href="https://github.com/chanifselifan"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-purple-400 transition"
          >
            <FaGithub size={20} />
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;