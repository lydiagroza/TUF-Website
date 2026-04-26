import Navbar from "./components/Navbar";

const AUDIOWIDE = { fontFamily: "'Audiowide', sans-serif" } as const;

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <Navbar />

      {/* ── HERO ── */}
      <section
        id="home"
        className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      >
        {/* layered background */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#001a33] via-[#00111f] to-[#00111f]" />
        {/* green atmospheric glow */}
        <div className="hero-glow absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#57d921]/8 rounded-full blur-[130px] pointer-events-none" />
        {/* decorative disc rings */}
        <div className="spin-slow absolute top-16 right-12 w-36 h-36 border border-[#57d921]/15 rounded-full pointer-events-none" />
        <div className="spin-reverse absolute top-16 right-12 w-20 h-20 m-8 border border-[#57d921]/10 rounded-full pointer-events-none" />
        <div className="absolute bottom-32 left-8 w-56 h-56 border border-white/5 rounded-full pointer-events-none" />
        <div className="absolute bottom-32 left-8 w-36 h-36 m-10 border border-white/5 rounded-full pointer-events-none" />
        <div className="absolute top-1/3 right-1/4 w-4 h-4 bg-[#57d921]/40 rounded-full pointer-events-none" />
        <div className="absolute bottom-1/3 left-1/3 w-2 h-2 bg-[#57d921]/30 rounded-full pointer-events-none" />

        {/* content */}
        <div className="relative z-10 flex flex-col items-center text-center px-6 gap-8 py-32">
          {/* logo with glow */}
          <div className="hero-logo relative">
            <div className="hero-glow absolute inset-0 bg-[#57d921]/15 blur-3xl rounded-full scale-125 pointer-events-none" />
            <img
              src="/___TUF%20Logo%20with%20Est.2019/high-res.png"
              alt="TUF Logo"
              className="hero-float relative w-44 h-44 md:w-60 md:h-60 object-contain drop-shadow-2xl"
            />
          </div>

          {/* title */}
          <div className="flex flex-col items-center gap-1">
            <h1
              className="hero-title-1 text-4xl md:text-6xl lg:text-7xl font-bold tracking-wider text-white leading-none"
              style={AUDIOWIDE}
            >
              TRANSILVANIA
            </h1>
            <span
              className="hero-title-2 text-xl md:text-3xl lg:text-4xl font-bold tracking-widest text-[#57d921]"
              style={AUDIOWIDE}
            >
              ULTIMATE FRISBEE
            </span>
          </div>

          {/* sub */}
          <p className="hero-sub text-white/50 text-base md:text-lg tracking-[0.25em] uppercase">
            Est. 2019 &middot; Bra&#x219;ov, Romania
          </p>

          {/* CTAs */}
          <div className="hero-cta flex flex-col sm:flex-row gap-4 mt-2">
            <a
              href="#join"
              className="px-9 py-3.5 bg-[#57d921] text-[#00111f] font-bold rounded-full text-base hover:bg-[#4bc91c] transition-all hover:scale-105 shadow-lg shadow-[#57d921]/25"
            >
              Join the Team
            </a>
            <a
              href="#about"
              className="px-9 py-3.5 border-2 border-white/25 text-white font-medium rounded-full text-base hover:border-[#57d921]/60 hover:text-[#57d921] transition-all"
            >
              Our Story
            </a>
          </div>
        </div>

        {/* scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30">
          <span className="text-xs tracking-[0.2em] uppercase">Scroll</span>
          <svg className="w-4 h-5 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <div className="bg-[#57d921] text-[#001428] py-5">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 divide-y-2 md:divide-y-0 md:divide-x-2 divide-[#001428]/15">
          {[
            { value: "2019", label: "Founded" },
            { value: "Brașov", label: "Home City" },
            { value: "Mixed", label: "Gender Open" },
            { value: "SOTG", label: "Spirit First" },
          ].map(({ value, label }, i) => (
            <div key={label} data-animate="fade" data-delay={i * 80} className="flex flex-col items-center py-2 md:py-0">
              <span className="text-2xl md:text-3xl font-bold leading-none" style={AUDIOWIDE}>
                {value}
              </span>
              <span className="text-xs uppercase tracking-widest mt-1 opacity-60">{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── ABOUT ── */}
      <section id="about" className="py-28 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
            {/* text */}
            <div className="flex-1 max-w-xl">
              <span data-animate="slide-right" data-delay="0" className="text-[#57d921] text-xs font-bold tracking-[0.25em] uppercase">
                Who We Are
              </span>
              <h2
                data-animate="slide-right" data-delay="100"
                className="text-3xl md:text-5xl font-bold text-white mt-3 mb-6 leading-tight"
                style={AUDIOWIDE}
              >
                We Are TUF
              </h2>
              <p data-animate="slide-right" data-delay="200" className="text-white/65 text-lg leading-relaxed mb-5">
                Transilvania Ultimate Frisbee was born in 2019 in the heart of Brașov,
                Romania. Nestled between the Carpathian mountains, we are a community united
                by our love for ultimate frisbee, the great outdoors, and the Spirit of the Game.
              </p>
              <p data-animate="slide-right" data-delay="300" className="text-white/65 text-lg leading-relaxed mb-8">
                Whether you&apos;re a seasoned player or have never touched a disc,
                TUF welcomes you. We train, compete, and grow together — on and off the field.
              </p>
              <a
                data-animate="slide-right" data-delay="400"
                href="https://www.instagram.com/transylvania_ultimate/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#57d921] font-semibold text-sm tracking-wide hover:gap-4 transition-all group"
              >
                Follow our journey on Instagram
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>

            {/* cards */}
            <div className="flex-1 flex flex-col gap-4 w-full max-w-md">
              {[
                {
                  icon: "🏔️",
                  title: "Community",
                  desc: "A tight-knit group of players who push each other to grow, on and off the field.",
                },
                {
                  icon: "🥏",
                  title: "Passion",
                  desc: "We live and breathe ultimate frisbee — from casual park throws to competitive tournaments.",
                },
                {
                  icon: "🤝",
                  title: "Spirit of the Game",
                  desc: "Fair play, mutual respect, and joy. These aren't rules — they're who we are.",
                },
              ].map(({ icon, title, desc }, i) => (
                <div
                  key={title}
                  data-animate="slide-left"
                  data-delay={i * 120}
                  className="bg-[#001428] border border-white/8 rounded-2xl p-6 hover:border-[#57d921]/35 transition-all hover:-translate-y-0.5 group"
                >
                  <span className="text-3xl block mb-3">{icon}</span>
                  <h3 className="text-white font-bold text-lg mb-2">{title}</h3>
                  <p className="text-white/55 text-sm leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── ULTIMATE FRISBEE ── */}
      <section id="ultimate" className="py-28 px-6 bg-[#000e1a]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span data-animate="fade" data-delay="0" className="text-[#57d921] text-xs font-bold tracking-[0.25em] uppercase">
              The Sport
            </span>
            <h2
              data-animate="fade" data-delay="100"
              className="text-3xl md:text-5xl font-bold text-white mt-3 mb-5"
              style={AUDIOWIDE}
            >
              What is Ultimate?
            </h2>
            <p data-animate="fade" data-delay="200" className="text-white/60 text-lg max-w-2xl mx-auto leading-relaxed">
              A fast-paced, non-contact team sport played with a flying disc. It combines
              the flow of football, the footwork of soccer, and the leaping of basketball
              — governed by one unique principle: the Spirit of the Game.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                badge: "7v7",
                title: "Team Sport",
                desc: "Two teams of 7 compete on a rectangular field with endzones. Score by catching the disc in the opposing endzone.",
              },
              {
                badge: "SOTG",
                title: "Spirit of the Game",
                desc: "Players self-referee. Mutual respect and fair play are the core of ultimate — no referees needed.",
              },
              {
                badge: "0",
                title: "No Contact",
                desc: "Physical contact is not allowed. Skill, speed, and strategy win games — not aggression.",
              },
              {
                badge: "Mixed",
                title: "Gender Inclusive",
                desc: "Mixed ultimate puts men and women on the same field. Ultimate leads the way in gender equity in sport.",
              },
              {
                badge: "80+",
                title: "Countries",
                desc: "Ultimate is played across 6 continents. Wherever you travel, there's a community ready to play.",
              },
              {
                badge: "∞",
                title: "Compete & Travel",
                desc: "From local pick-up games to international tournaments — the disc takes you to amazing places and people.",
              },
            ].map(({ badge, title, desc }, i) => (
              <div
                key={title}
                data-animate
                data-delay={i * 75}
                className="bg-[#001428] border border-white/8 rounded-2xl p-8 hover:border-[#57d921]/30 transition-all hover:-translate-y-1 group"
              >
                <div
                  className="text-3xl font-bold text-[#57d921]/25 group-hover:text-[#57d921]/50 transition-colors mb-4 leading-none"
                  style={AUDIOWIDE}
                >
                  {badge}
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{title}</h3>
                <p className="text-white/55 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── JOIN US ── */}
      <section id="join" className="py-32 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#001a33] to-[#00111f]" />
        {/* glow */}
        <div className="absolute -top-20 right-0 w-[500px] h-[500px] bg-[#57d921]/6 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute -bottom-20 left-0 w-[400px] h-[400px] bg-[#57d921]/4 rounded-full blur-[100px] pointer-events-none" />
        {/* decorative rings */}
        <div className="absolute right-10 top-1/2 -translate-y-1/2 w-64 h-64 border border-[#57d921]/10 rounded-full pointer-events-none hidden lg:block" />
        <div className="absolute right-10 top-1/2 -translate-y-1/2 w-40 h-40 m-12 border border-[#57d921]/8 rounded-full pointer-events-none hidden lg:block" />

        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <span data-animate="fade" data-delay="0" className="text-[#57d921] text-xs font-bold tracking-[0.25em] uppercase">
            Get Involved
          </span>
          <h2
            data-animate="scale" data-delay="100"
            className="text-4xl md:text-6xl font-bold text-white mt-3 mb-6 leading-tight"
            style={AUDIOWIDE}
          >
            Ready to Fly?
          </h2>
          <p data-animate="fade" data-delay="200" className="text-white/65 text-xl leading-relaxed mb-10">
            No experience needed — just show up, grab a disc, and discover why ultimate
            frisbee is more than a sport. Training sessions are open to everyone.
          </p>
          <a
            data-animate="scale" data-delay="320"
            href="https://www.instagram.com/transylvania_ultimate/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-10 py-4 bg-[#57d921] text-[#00111f] font-bold rounded-full text-lg hover:bg-[#4bc91c] transition-all hover:scale-105 shadow-2xl shadow-[#57d921]/25"
          >
            <InstagramIcon className="w-5 h-5" />
            Find Us on Instagram
          </a>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-[#000810] border-t border-white/8 py-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          {/* brand */}
          <div className="flex items-center gap-4">
            <img
              src="/___TUF%20Logo%20with%20Est.2019/blackwhite/white.png"
              alt="TUF Logo"
              className="h-12 w-auto object-contain"
            />
            <div>
              <div className="text-white font-bold tracking-wider" style={AUDIOWIDE}>
                TUF
              </div>
              <div className="text-white/35 text-xs tracking-wide">
                Transilvania Ultimate Frisbee
              </div>
            </div>
          </div>

          {/* nav */}
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-white/35 text-sm">
            <a href="#about" className="hover:text-[#57d921] transition-colors">
              About
            </a>
            <a href="#ultimate" className="hover:text-[#57d921] transition-colors">
              Ultimate
            </a>
            <a href="#join" className="hover:text-[#57d921] transition-colors">
              Join Us
            </a>
            <a
              href="https://www.instagram.com/transylvania_ultimate/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#57d921] transition-colors"
            >
              Instagram
            </a>
          </div>

          {/* copy */}
          <p className="text-white/25 text-sm">
            © {new Date().getFullYear()} TUF &middot; Est. 2019
          </p>
        </div>
      </footer>
    </>
  );
}
