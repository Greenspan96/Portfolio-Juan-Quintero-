import { useRef, useState } from 'react';
import { InteractiveDotsCanvas } from '../components/InteractiveDotsCanvas';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { ABOUT_CONTENT, ABOUT_SKILLS, BRAND_ASSETS, CONTACT_INFO } from '../data/portfolioData';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submittedData, setSubmittedData] = useState<{
    name: string;
    email: string;
    message: string;
  } | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmittedData({
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
    });
    setName('');
    setEmail('');
    setMessage('');
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <>
      {/* HERO / ABOUT ME INTRO WITH INTERACTIVE DOTS GRID */}
      <section
        ref={heroRef}
        id="about"
        className="w-full relative overflow-hidden bg-gradient-to-b from-[#E0EAF5]/70 via-white to-white py-14 md:py-20"
      >
        <InteractiveDotsCanvas containerRef={heroRef} />
        <div className="absolute top-10 left-10 w-64 h-64 rounded-full bg-[#E0EAF5]/40 blur-3xl z-0 pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full bg-[#FF8E2B]/10 blur-3xl z-0 pointer-events-none" />

        <div className="max-w-[1160px] mx-auto px-6 lg:px-10 relative z-10">
          {/* Top Bar */}
          <div className="mb-10 flex items-center justify-between">
            <a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              className="back-to-top text-xs uppercase tracking-wider bg-white/85 backdrop-blur-sm"
            >
              <span>← Back</span>
            </a>
            <span className="font-oswald uppercase text-xs tracking-widest text-brandNavy/80 hidden sm:inline-block">
              Profile &amp; Contact
            </span>
          </div>

          {/* 2-Column Portrait + Bio Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Portrait Column */}
            <div className="lg:col-span-5">
              <div className="relative w-full max-w-[420px] mx-auto aspect-[4/5] rounded-3xl overflow-hidden bg-brandBlueSoft shadow-lg hover:shadow-2xl transition-all duration-500 ease-out group">
                <ImageWithFallback
                  src={ABOUT_CONTENT.portrait.src}
                  alt={ABOUT_CONTENT.portrait.alt}
                  fallbackLabel="Juan Quintero"
                  className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                />
                <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md rounded-2xl px-4 py-3 flex items-center justify-between shadow-sm">
                  <div>
                    <p className="font-oswald uppercase text-sm font-bold text-brandNavy tracking-wide">
                      Juan Quintero
                    </p>
                    <p className="font-lato text-xs text-brandNavy/75">
                      Product, Visual &amp; UX/UI Designer
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brandBlueSoft font-oswald uppercase text-[11px] font-bold text-brandNavy">
                    <span className="w-2 h-2 rounded-full bg-brandOrange" aria-hidden="true" />
                    Ottawa, CA
                  </span>
                </div>
              </div>
            </div>

            {/* Bio Column */}
            <div className="lg:col-span-7 flex flex-col items-start">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#0D2137]/15 shadow-sm mb-5">
                <span className="w-2 h-2 rounded-full bg-brandOrange" aria-hidden="true" />
                <span className="font-oswald uppercase tracking-widest text-xs font-semibold text-brandNavy">
                  4+ Years Multidisciplinary Experience
                </span>
              </div>
              <h1 className="font-oswald text-5xl sm:text-6xl md:text-7xl font-bold uppercase tracking-tight text-brandNavy leading-[1.05]">
                {ABOUT_CONTENT.heading}
              </h1>
              <div className="w-16 h-1 bg-brandOrange rounded-full mt-5 mb-6" />
              <p className="font-lato text-lg sm:text-xl text-brandNavy/85 leading-relaxed max-w-2xl">
                {ABOUT_CONTENT.bio}
              </p>

              <div className="flex flex-wrap items-center gap-4 mt-8">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="resume-button px-7 py-3 text-sm tracking-wider !bg-brandNavy !text-white hover:!bg-brandOrangeAccessible hover:!border-brandOrangeAccessible"
                >
                  Let’s Work Together
                </a>
                <a
                  href={BRAND_ASSETS.resumeUrl}
                  download="Juan-Quintero-Resume.pdf"
                  className="resume-button px-7 py-3 text-sm tracking-wider gap-2"
                >
                  <span className="material-symbols-outlined text-lg" aria-hidden="true">
                    download
                  </span>
                  <span>Download Resume (PDF)</span>
                </a>
                <a
                  href="/#project-overview"
                  onClick={(e) => handleLink(e, '/#project-overview')}
                  className="resume-button px-7 py-3 text-sm tracking-wider"
                >
                  Explore Selected Work
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS & CAPABILITIES SECTION */}
      <section
        className="w-full bg-brandBlueSoft py-16 md:py-24 border-t border-b border-[#0D2137]/10"
        id="skills"
      >
        <div className="max-w-[1160px] mx-auto px-6 lg:px-10">
          <div className="text-center mb-14">
            <span className="font-oswald uppercase font-bold text-xs tracking-widest text-[#9A4000]">
              Toolkit &amp; Strengths
            </span>
            <h2 className="font-oswald text-3xl sm:text-5xl font-bold uppercase tracking-tight text-brandNavy mt-1">
              Skills &amp; Languages
            </h2>
            <div className="w-16 h-1 bg-brandOrange mx-auto mt-4 rounded-full" />
          </div>

          <div className="flex flex-col gap-8">
            {/* Digital Skills Card */}
            <div className="bg-white border-[3px] border-brandNavy rounded-3xl p-8 sm:p-10 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <span className="w-10 h-10 rounded-full bg-brandBlueSoft flex items-center justify-center text-brandNavy">
                  <span className="material-symbols-outlined text-xl">construction</span>
                </span>
                <h3 className="font-oswald text-2xl sm:text-3xl font-bold uppercase tracking-tight text-brandNavy">
                  Digital Skills
                </h3>
              </div>
              <ul className="flex flex-wrap gap-3">
                {ABOUT_SKILLS.digital.map((skill) => (
                  <li key={skill} className="skill-pill">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>

            {/* Soft Skills & Languages Split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Soft Skills Card */}
              <div className="lg:col-span-7 bg-white border-[3px] border-brandNavy rounded-3xl p-8 sm:p-10 shadow-sm flex flex-col justify-between">
                <div className="flex items-center gap-3 mb-6">
                  <span className="w-10 h-10 rounded-full bg-brandBlueSoft flex items-center justify-center text-brandNavy">
                    <span className="material-symbols-outlined text-xl">diversity_3</span>
                  </span>
                  <h3 className="font-oswald text-2xl sm:text-3xl font-bold uppercase tracking-tight text-brandNavy">
                    Soft Skills
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {ABOUT_SKILLS.soft.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-2xl bg-brandBlueSoft/50 border-2 border-brandNavy/15 p-5 flex flex-col items-center text-center gap-3 hover:border-brandNavy transition-colors"
                    >
                      <span className="material-symbols-outlined text-3xl text-brandNavy" aria-hidden="true">
                        {item.icon}
                      </span>
                      <h4 className="font-oswald text-lg font-bold uppercase text-brandNavy">
                        {item.title}
                      </h4>
                      <p className="font-lato text-xs text-brandNavy/75 leading-relaxed text-balance">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Languages Card */}
              <div className="lg:col-span-5 bg-white border-[3px] border-brandNavy rounded-3xl p-8 sm:p-10 shadow-sm flex flex-col justify-between">
                <div className="flex items-center gap-3 mb-6">
                  <span className="w-10 h-10 rounded-full bg-brandBlueSoft flex items-center justify-center text-brandNavy">
                    <span className="material-symbols-outlined text-xl">translate</span>
                  </span>
                  <h3 className="font-oswald text-2xl sm:text-3xl font-bold uppercase tracking-tight text-brandNavy">
                    Languages
                  </h3>
                </div>
                <div className="flex flex-col gap-4">
                  {ABOUT_SKILLS.languages.map((lang) => (
                    <div
                      key={lang.name}
                      className="flex items-center justify-between p-4 rounded-2xl bg-brandBlueSoft/50 border-2 border-brandNavy/15"
                    >
                      <span className="font-oswald text-lg font-bold uppercase text-brandNavy">
                        {lang.name}
                      </span>
                      <span
                        className={`px-3.5 py-1 rounded-full font-lato text-xs font-bold ${lang.badgeClass}`}
                      >
                        {lang.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MERGED CONTACT SECTION */}
      <section className="w-full bg-white py-20 md:py-28" id="contact">
        <div className="max-w-[1160px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Direct Details */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div>
                <span className="font-oswald uppercase font-bold text-xs tracking-widest text-brandOrangeAccessible">
                  Get in Touch
                </span>
                <h2 className="font-oswald text-4xl sm:text-5xl font-bold uppercase tracking-tight text-brandNavy mt-1">
                  {ABOUT_CONTENT.contactHeading}
                </h2>
                <div className="w-16 h-1 bg-brandOrange mt-4 rounded-full" />
              </div>
              <p className="font-lato text-base sm:text-lg text-brandNavy/80 leading-relaxed">
                {ABOUT_CONTENT.contactIntro}
              </p>

              <div className="flex flex-col gap-4 mt-2">
                <div className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-brandBlueSoft/45 border-2 border-brandNavy/15 hover:border-brandNavy transition-colors group">
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="flex items-center gap-4 min-w-0"
                  >
                    <span className="w-11 h-11 rounded-xl bg-white border-2 border-brandNavy flex items-center justify-center text-brandNavy group-hover:bg-brandOrange group-hover:border-brandOrange group-hover:text-white transition-colors shrink-0">
                      <span className="material-symbols-outlined text-xl">mail</span>
                    </span>
                    <div className="min-w-0">
                      <span className="block font-oswald uppercase text-xs tracking-wider text-brandNavy/70">
                        Email
                      </span>
                      <span className="font-lato font-bold text-sm sm:text-base text-brandNavy truncate block">
                        {CONTACT_INFO.email}
                      </span>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="px-3 py-1.5 rounded-xl bg-white border border-brandNavy/25 text-xs font-oswald uppercase tracking-wider text-brandNavy hover:bg-brandNavy hover:text-white transition-colors shrink-0 cursor-pointer"
                  >
                    {copiedEmail ? 'Copied' : 'Copy'}
                  </button>
                </div>

                <div className="flex items-center gap-4 p-4 rounded-2xl bg-brandBlueSoft/45 border-2 border-brandNavy/15">
                  <span className="w-11 h-11 rounded-xl bg-white border-2 border-brandNavy flex items-center justify-center text-brandNavy shrink-0">
                    <span className="material-symbols-outlined text-xl">location_on</span>
                  </span>
                  <div>
                    <span className="block font-oswald uppercase text-xs tracking-wider text-brandNavy/70">
                      Location
                    </span>
                    <span className="font-lato font-bold text-sm sm:text-base text-brandNavy">
                      {CONTACT_INFO.location}
                    </span>
                  </div>
                </div>

                <a
                  href={CONTACT_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-2xl bg-brandBlueSoft/45 border-2 border-brandNavy/15 hover:border-brandNavy transition-colors group"
                >
                  <span className="w-11 h-11 rounded-xl bg-white border-2 border-brandNavy flex items-center justify-center text-brandNavy group-hover:bg-brandOrange group-hover:border-brandOrange group-hover:text-white transition-colors shrink-0">
                    <span className="material-symbols-outlined text-xl">open_in_new</span>
                  </span>
                  <div>
                    <span className="block font-oswald uppercase text-xs tracking-wider text-brandNavy/70">
                      LinkedIn
                    </span>
                    <span className="font-lato font-bold text-sm sm:text-base text-brandNavy">
                      linkedin.com/in/juan-quintero96
                    </span>
                  </div>
                </a>
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="lg:col-span-7 bg-brandBlueSoft/40 border-[3px] border-brandNavy rounded-3xl p-8 sm:p-10 shadow-sm">
              <h3 className="font-oswald text-2xl sm:text-3xl font-bold uppercase tracking-tight text-brandNavy mb-6">
                Send a Direct Message
              </h3>

              {submittedData ? (
                <div className="bg-white border-2 border-brandNavy rounded-2xl p-6 sm:p-8 space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-full bg-brandOrange text-white flex items-center justify-center">
                      <span className="material-symbols-outlined text-xl">check</span>
                    </span>
                    <div>
                      <h4 className="font-oswald text-xl font-bold uppercase text-brandNavy">
                        Message Ready to Send
                      </h4>
                      <p className="font-lato text-sm text-brandNavy/75">
                        Thanks, {submittedData.name}! Your inquiry has been recorded.
                      </p>
                    </div>
                  </div>
                  <div className="rounded-xl bg-brandBlueSoft/50 p-4 text-sm font-lato text-brandNavy/85 space-y-1">
                    <p>
                      <strong className="text-brandNavy">From:</strong> {submittedData.email}
                    </p>
                    <p className="line-clamp-3">
                      <strong className="text-brandNavy">Message:</strong> {submittedData.message}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={`mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
                        `Portfolio Inquiry from ${submittedData.name}`,
                      )}&body=${encodeURIComponent(
                        `Name: ${submittedData.name}\nEmail: ${submittedData.email}\n\n${submittedData.message}`,
                      )}`}
                      className="resume-button px-6 py-2.5 text-xs sm:text-sm bg-brandNavy !text-white hover:!bg-brandOrange hover:!border-brandOrange"
                    >
                      Open in Email App
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedData(null)}
                      className="resume-button px-5 py-2.5 text-xs sm:text-sm"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-oswald uppercase text-xs font-bold tracking-wider text-brandNavy mb-2"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full rounded-xl border-2 border-brandNavy/25 bg-white px-4 py-3 font-lato text-base text-brandNavy placeholder-brandNavy/45 focus:border-brandNavy focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-oswald uppercase text-xs font-bold tracking-wider text-brandNavy mb-2"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border-2 border-brandNavy/25 bg-white px-4 py-3 font-lato text-base text-brandNavy placeholder-brandNavy/45 focus:border-brandNavy focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-oswald uppercase text-xs font-bold tracking-wider text-brandNavy mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about your project, timeline, or role..."
                      className="w-full rounded-xl border-2 border-brandNavy/25 bg-white px-4 py-3 font-lato text-base text-brandNavy placeholder-brandNavy/45 focus:border-brandNavy focus:outline-none transition-colors"
                    />
                  </div>
                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="resume-button px-8 py-3.5 text-sm tracking-wider !bg-brandNavy !text-white hover:!bg-brandOrangeAccessible hover:!border-brandOrangeAccessible"
                    >
                      Send Message
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
