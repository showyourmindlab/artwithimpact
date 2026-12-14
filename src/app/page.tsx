"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { motion, type Variants } from "framer-motion";
import { ArrowUp, Film, Handshake, Menu, Users, X } from "lucide-react";
import { Link as ScrollLink } from "react-scroll";

type Lang = "ko" | "en";
type L = Record<Lang, string>;

const LANG_KEY = "awi-lang";

const ui = {
  heroKicker: { ko: "예술로 세상을 바꾸다", en: "Changing the World Through Art" },
  heroLead: {
    ko: "Art With Impact은 모든 크리에이티브한 시도를 통해 우리 사회에 변화를 만들어내는 프로젝트를 지원하는 프로그램입니다.",
    en: "Art With Impact supports projects that create change in our society through every kind of creative endeavor."
  },
  viewPrograms: { ko: "프로그램 보기", en: "View Programs" },
  videoArchive: { ko: "영상 아카이브", en: "Video Archive" },
  about: {
    ko: "Art With Impact 프로그램은 예술과 기술을 통한 사회적 변화(Social Impact)를 만들어내는 다양한 창의적 시도를 지원하기 위해 서강대학교 ART & TECHNOLOGY 학과에서 2022년에 시작되었습니다. 우리는 인권, 사회적 불평등, 지속 가능한 환경, 청년 세대의 행복, 사회적 양극화, 그리고 AI로 인한 변화 등 우리 사회가 직면한 여러 문제들에 주목합니다. 2023년부터 미국 NGO 단체인 CARE의 기금을 기반으로 전시 여성 인권 문제를 다루는 크리에이터를 지원하며, 예술경영지원센터 아트코리아랩의 예술창업프로그램을 운영하였고, 2026년부터는 Kakao Impact 재단과 함께 테크포임팩트 수업을 공동 진행합니다. 2027년부터는 Dalio Philanthropies의 OceanX 프로그램과 함께 해양 환경을 주제로 한 크리에이티브 프로젝트를 공동 지원합니다.",
    en: "Art With Impact was launched in 2022 in the Department of Art & Technology at Sogang University to support creative endeavors that drive social impact through art and technology. We focus on the challenges our society faces, including human rights, social inequality, environmental sustainability, the well-being of young people, social polarization, and the changes brought by AI. Since 2023, we have supported creators addressing women's human rights in wartime with funding from CARE, a U.S. NGO, and have run the arts startup program of Arts Korea Lab at the Korea Arts Management Service. From 2026, we co-teach a Tech for Impact course with the Kakao Impact Foundation. Starting in 2027, we will also partner with OceanX, an initiative of Dalio Philanthropies, to support creative projects on the ocean environment."
  },
  committeeSubtitle: {
    ko: "Art With Impact를 운영하는 교수진을 소개합니다.",
    en: "Meet the faculty who run Art With Impact."
  },
  courseSite: { ko: "2026-1 수업 사이트 가기", en: "Visit the Spring 2026 course site" },
  archiveIntro: {
    ko: "유튜브 플레이리스트를 아래에서 바로 탐색·재생할 수 있습니다. 크리에이티브 프로젝트와 예술창업 성과를 각각 모아 두었습니다.",
    en: "Browse and play our YouTube playlists right here. Creative Projects and Arts Startup outcomes are collected in separate playlists."
  },
  openOnYouTube: { ko: "YouTube에서 열기", en: "Open on YouTube" }
};

const sections = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "committee", label: "Committee" },
  { id: "programs", label: "Programs" },
  { id: "archive", label: "Archive" },
  { id: "impacts", label: "Impacts" },
  { id: "sponsors", label: "Partners" }
];

const committee: { name: L; role: L; image: string }[] = [
  {
    name: { ko: "김주섭", en: "Jusub Kim" },
    role: {
      ko: "서강대 ART & TECHNOLOGY 학과 교수, Founder & Director",
      en: "Professor, Dept. of Art & Technology, Sogang University; Founder & Director"
    },
    image: "/images/jusub.jpg"
  },
  {
    name: { ko: "김상용", en: "Sangyong Kim" },
    role: {
      ko: "서강대 ART & TECHNOLOGY 학과 교수",
      en: "Professor, Dept. of Art & Technology, Sogang University"
    },
    image: "/images/nico.jpg"
  },
  {
    name: { ko: "최용순", en: "Yongsoon Choi" },
    role: {
      ko: "서강대 ART & TECHNOLOGY 학과 교수, Sogang-OceanX Program 책임자",
      en: "Professor, Dept. of Art & Technology, Sogang University; Director, Sogang-OceanX Program"
    },
    image: "/images/yongsoon.jpg"
  }
];

const programs: { title: L; image: string; description: L; link?: string }[] = [
  {
    title: { ko: "크리에이티브 프로젝트", en: "Creative Projects" },
    image: "/images/rewind.jpg",
    description: {
      ko: "매년 연초에 선발된 팀들이 한 해동안 제작비를 지원받아 사회 혁신을 위한 프로젝트를 수행합니다. 연말 우수 프로젝트에는 별도 장학금을 수여하고 국제성과공유회에서 성과를 공유합니다.",
      en: "Teams selected at the start of each year receive production funding to carry out social innovation projects over the year. Outstanding projects receive scholarships at year-end and present their results at an international showcase."
    }
  },
  {
    title: { ko: "정규 수업", en: "Courses" },
    image: "/images/class.png",
    description: {
      ko: "예술, 기술, 사회 혁신을 주제로 정규수업을 운영합니다. 2026-1 'Art, Technology, and Social Impact' 수업은 카카오임팩트 재단과 공동 운영됩니다.",
      en: "We offer for-credit courses on art, technology, and social innovation. The Spring 2026 course 'Art, Technology, and Social Impact' is co-taught with the Kakao Impact Foundation."
    },
    link: "https://sogangimpact2026.vercel.app/"
  },
  {
    title: { ko: "예술 창업", en: "Arts Startup" },
    image: "/images/startup.png",
    description: {
      ko: "선발된 3개 예비 창업팀이 6개월간 예술 창업 교육과 지원을 받으며 창업을 실험합니다. 2023년부터 아트코리아랩 예술창업 사업으로 운영됩니다.",
      en: "Three selected early-stage teams receive six months of arts entrepreneurship training and support as they test their ventures. Since 2023, the program has run as part of Arts Korea Lab's arts startup initiative."
    }
  }
];

const impacts: { year: string; items: L[] }[] = [
  {
    year: "2026",
    items: [
      {
        ko: "체혐형 전시 '공론지', ISEA(International Symposium on Electronic Art) 2026 Dubai 에서 발표",
        en: "Interactive exhibition 'Gongronji' presented at ISEA (International Symposium on Electronic Art) 2026 Dubai"
      },
      {
        ko: "카카오임팩트 테크포임팩트 수업 공동 운영, Art, Technology, and Social Impact",
        en: "Co-taught the Kakao Impact Tech for Impact course 'Art, Technology, and Social Impact'"
      }
    ]
  },
  {
    year: "2025",
    items: [
      {
        ko: "단편영상 '리와인드' 서강청년영화제 상영작 선정",
        en: "Short film 'Rewind' selected for screening at the Sogang Youth Film Festival"
      },
      {
        ko: "체험형 전시 '고쳐쓰기' 대구희움일본군위안부 역사관 전시",
        en: "Interactive exhibition 'Rewriting' shown at the Heeum Museum of Japanese Military 'Comfort Women' History in Daegu"
      },
      {
        ko: "체험형 전시 '기록도록' 서강대학교 이주연 갤러리 전시",
        en: "Interactive exhibition 'Girokdorok' shown at Lee Ju-yeon Gallery, Sogang University"
      },
      {
        ko: "예술창업팀 UDN과 INKUDA, 2025 아트코리아랩 대학예술창업 피칭어워즈에서 최종 우수팀으로 선정",
        en: "Arts startup teams UDN and INKUDA named top teams at the 2025 Arts Korea Lab University Arts Startup Pitching Awards"
      }
    ]
  },
  {
    year: "2024",
    items: [
      {
        ko: "미국 UCLA 등 4개 대학과 함께 위안부 문제 인문예술 프로젝트 국제공동발표회 개최",
        en: "Hosted an international joint presentation of humanities and arts projects on the 'comfort women' issue with four universities, including UCLA"
      },
      {
        ko: "크리에이티브 프로젝트 3개팀(오윈, 러닝걸스, 도토리), Art & Technology Conference 에서 전시",
        en: "Three Creative Projects teams (Owin, Running Girls, Dotori) exhibited at the Art & Technology Conference"
      }
    ]
  },
  {
    year: "2023",
    items: [
      {
        ko: "UDN팀 다큐멘터리 '소망빛(Wishful Light)' 미국 LA Women in Film Festival 공식 선정",
        en: "UDN team's documentary 'Wishful Light' officially selected for the LA Women in Film Festival"
      },
      {
        ko: "가상 AI 캐릭터 디토 프로젝트 ISEA(International Symposium on Electronic Art) 2025 발표",
        en: "Virtual AI character project 'Ditto' presented at ISEA (International Symposium on Electronic Art) 2025"
      },
      {
        ko: "수신양호팀 팀장, MIT Media Lab 소셜 임팩트 분야 대학원 진학",
        en: "Leader of team Susin Yangho went on to graduate study in social impact at the MIT Media Lab"
      },
      {
        ko: "걷는사이 팀, 2023 아트코리아랩 대학예술창업 최우수상 선정",
        en: "Team Geonneun Sai won the top prize in the 2023 Arts Korea Lab University Arts Startup program"
      }
    ]
  }
];

const sponsors = [
  { name: "CARE", image: "/images/care-logo.png" },
  { name: "KakaoImpact", image: "/images/kakaoimpact-logo.jpg" },
  { name: "ARTS KOREA LAB", image: "/images/artskorea-logo.jpg" },
  { name: "OceanX", image: "/images/oceanx-logo.jpg" }
];

const footerLogos = ["/images/sogang-logo.png", "/images/at-logo.png"];

const heroEtcImages = [
  "/images/etc/1.jpg",
  "/images/etc/2.jpg",
  "/images/etc/3.jpg",
  "/images/etc/4.jpg",
  "/images/etc/5.jpg",
  "/images/etc/6.jpg",
  "/images/etc/7.jpg",
  "/images/etc/8.jpg",
  "/images/etc/9.jpg"
];

/** PRD Section 5 — Project Video Archive */
const videoPlaylists: { title: L; subtitle: L; embedSrc: string; playlistUrl: string }[] = [
  {
    title: { ko: "CARE 프로그램", en: "CARE Program" },
    subtitle: {
      ko: "미국 NGO 단체 CARE 와 함께하는 여성인권 인식 제고 위한 창작 지원 프로그램",
      en: "Creative support program with the U.S. NGO CARE to raise awareness of women's human rights"
    },
    embedSrc:
      "https://www.youtube.com/embed/videoseries?list=PLSEuiTyopfUF_niq75QQf-WH5cGAGEiCi",
    playlistUrl:
      "https://youtube.com/playlist?list=PLSEuiTyopfUF_niq75QQf-WH5cGAGEiCi&si=Q5yZgP5E600K-lY5"
  },
  {
    title: { ko: "예술창업", en: "Arts Startup" },
    subtitle: {
      ko: "아트코리아랩과 함께하는 예술창업 교육 및 지원 프로그램",
      en: "Arts entrepreneurship education and support program with Arts Korea Lab"
    },
    embedSrc:
      "https://www.youtube.com/embed/PkkH1onwgAE?si=GsodOZmEC8qOjyUz",
    playlistUrl:
      "https://youtube.com/playlist?list=PLSEuiTyopfUF3Yz4EtnpfoI9yPNVSJPxR&si=ShfJ0dQirS8rDhsI"
  },
  {
    title: { ko: "ART, TECH & SOCIAL IMPACT", en: "ART, TECH & SOCIAL IMPACT" },
    subtitle: {
      ko: "Kakao Impact 재단과 함께하는 학석사 정규 수업",
      en: "Undergraduate and graduate course offered with the Kakao Impact Foundation"
    },
    embedSrc:
      "https://www.youtube.com/embed/videoseries?list=PLfHy3lk64xcw",
    playlistUrl:
      "https://www.youtube.com/playlist?list=PLfHy3lk64xcw"
  }
];

const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], when: "beforeChildren", staggerChildren: 0.08 }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }
};

function Reveal({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      variants={sectionVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [hiddenCommitteeImages, setHiddenCommitteeImages] = useState<Record<string, boolean>>(
    {}
  );
  const heroMosaicImages = useMemo(() => {
    if (heroEtcImages.length === 0) {
      return [];
    }
    return Array.from({ length: heroEtcImages.length }, (_, index) => heroEtcImages[index]);
  }, []);

  // Language: ?lang=en in the URL wins, then the visitor's last choice, then Korean.
  const [lang, setLang] = useState<Lang>("ko");
  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("lang");
    const saved = window.localStorage.getItem(LANG_KEY);
    const initial = fromUrl === "en" || fromUrl === "ko" ? fromUrl : saved === "en" ? "en" : "ko";
    setLang(initial);
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  const switchLang = (next: Lang) => {
    setLang(next);
    window.localStorage.setItem(LANG_KEY, next);
    const url = new URL(window.location.href);
    if (next === "en") url.searchParams.set("lang", "en");
    else url.searchParams.delete("lang");
    window.history.replaceState(null, "", url);
  };
  const t = (text: L) => text[lang];

  return (
    <>
      <header className="site-header">
        <div className="container nav-wrap">
          <strong>ART WITH IMPACT</strong>
          <nav className="desktop-nav" aria-label="section navigation">
            {sections.map((section) => (
              <ScrollLink
                key={section.id}
                to={section.id}
                spy
                smooth
                duration={500}
                offset={-70}
                onSetActive={(id: string) => setActiveSection(id)}
                className={`nav-link ${activeSection === section.id ? "is-active" : ""}`}
              >
                {section.label}
              </ScrollLink>
            ))}
          </nav>
          <div className="nav-actions">
            <div className="lang-toggle" role="group" aria-label="Language">
              {(["ko", "en"] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  className={lang === code ? "is-active" : ""}
                  aria-pressed={lang === code}
                  onClick={() => switchLang(code)}
                >
                  {code === "ko" ? "KO" : "EN"}
                </button>
              ))}
            </div>
            <button
              className="menu-btn"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="toggle mobile menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
        {mobileOpen && (
          <nav className="mobile-nav" aria-label="mobile section navigation">
            {sections.map((section) => (
              <ScrollLink
                key={section.id}
                to={section.id}
                spy
                smooth
                duration={500}
                offset={-70}
                onSetActive={(id: string) => setActiveSection(id)}
                className={`mobile-link ${activeSection === section.id ? "is-active" : ""}`}
                onClick={() => setMobileOpen(false)}
              >
                {section.label}
              </ScrollLink>
            ))}
          </nav>
        )}
      </header>

      <main className="page">
        <section id="hero" className="section hero">
          <div className="hero-shell">
            <div className="hero-mosaic">
              {heroMosaicImages.map((src, idx) => (
                <motion.div
                  variants={itemVariants}
                  whileHover={{ scale: 1.06 }}
                  transition={{ duration: 0.28 }}
                  className={`mosaic-tile tile-${idx + 1}`}
                  key={`${src}-${idx}`}
                >
                  <Image
                    src={src}
                    alt={`overview image ${idx + 1}`}
                    fill
                    sizes="(max-width: 768px) 50vw, 20vw"
                    className="cover"
                  />
                </motion.div>
              ))}
              {heroMosaicImages.length === 0 && (
                <>
                  <div className="mosaic-fallback" />
                  <div className="mosaic-fallback" />
                  <div className="mosaic-fallback" />
                </>
              )}
            </div>
            <motion.div
              className="hero-overlay"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <motion.div variants={itemVariants} className="hero-kicker">
                {t(ui.heroKicker)}
              </motion.div>
              <motion.h1 variants={itemVariants}>
                ART WITH IMPACT
                <span>Creative Action for Real Change</span>
              </motion.h1>
              <motion.p variants={itemVariants} className="lead">
                {t(ui.heroLead)}
              </motion.p>
              <motion.div variants={itemVariants} className="hero-actions">
                <ScrollLink to="programs" smooth duration={500} offset={-70} className="hero-btn primary">
                  {t(ui.viewPrograms)}
                </ScrollLink>
                <ScrollLink to="archive" smooth duration={500} offset={-70} className="hero-btn ghost">
                  {t(ui.videoArchive)}
                </ScrollLink>
              </motion.div>
            </motion.div>
          </div>
        </section>

        <section id="about" className="section">
          <Reveal>
            <h2>
              <Handshake size={20} /> About
            </h2>
            <motion.p variants={itemVariants}>
              {t(ui.about)}
            </motion.p>
          </Reveal>
        </section>

        <section id="committee" className="section committee-section">
          <Reveal>
            <motion.h2 variants={itemVariants}>
              <Users size={20} /> Committee
            </motion.h2>
            <motion.p variants={itemVariants} className="section-subtitle">
              {t(ui.committeeSubtitle)}
            </motion.p>
            <div className="card-grid three">
              {committee.map((member) => (
                <motion.article
                  variants={itemVariants}
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.26 }}
                  className="card"
                  key={member.image}
                >
                  <div className="portrait">
                    {!hiddenCommitteeImages[member.image] ? (
                      <Image
                        src={member.image}
                        alt={t(member.name)}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="cover"
                        onError={() =>
                          setHiddenCommitteeImages((prev) => ({ ...prev, [member.image]: true }))
                        }
                      />
                    ) : (
                      <div className="image-fallback">Image not found</div>
                    )}
                  </div>
                  <h3>{t(member.name)}</h3>
                  <p>{t(member.role)}</p>
                </motion.article>
              ))}
            </div>
          </Reveal>
        </section>

        <section id="programs" className="section">
          <Reveal>
            <h2>Programs</h2>
            <div className="card-grid">
              {programs.map((program) => (
                <motion.article
                  variants={itemVariants}
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.26 }}
                  className="card"
                  key={program.image}
                >
                  <div className="program-image">
                    <Image
                      src={program.image}
                      alt={t(program.title)}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="cover"
                    />
                  </div>
                  <h3>{t(program.title)}</h3>
                  <p>{t(program.description)}</p>
                  {program.link && (
                    <Link href={program.link} target="_blank" rel="noreferrer">
                      {t(ui.courseSite)}
                    </Link>
                  )}
                </motion.article>
              ))}
            </div>
          </Reveal>
        </section>

        <section id="archive" className="section archive-section">
          <Reveal>
            <h2>
              <Film size={20} /> Project Video Archive
            </h2>
            <p>
              {t(ui.archiveIntro)}
            </p>
            <div className="archive-playlists">
              {videoPlaylists.map((pl) => (
                <article className="archive-card" key={pl.playlistUrl}>
                  <h3>{t(pl.title)}</h3>
                  <p className="archive-subtitle">{t(pl.subtitle)}</p>
                  <div className="video-wrap">
                    <iframe
                      title={`${t(pl.title)} playlist`}
                      src={pl.embedSrc}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                    />
                  </div>
                  <Link href={pl.playlistUrl} target="_blank" rel="noreferrer">
                    {t(ui.openOnYouTube)}
                  </Link>
                </article>
              ))}
            </div>
          </Reveal>
        </section>

        <section id="impacts" className="section">
          <Reveal>
            <h2>Impacts</h2>
            <motion.div variants={itemVariants} className="timeline">
              {impacts.map((impact) => (
                <motion.article
                  variants={itemVariants}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.22 }}
                  className="timeline-item"
                  key={impact.year}
                >
                  <h3>{impact.year}</h3>
                  <ul>
                    {impact.items.map((item) => (
                      <li key={item.ko}>{t(item)}</li>
                    ))}
                  </ul>
                </motion.article>
              ))}
            </motion.div>
          </Reveal>
        </section>

        <section id="sponsors" className="section">
          <Reveal>
            <h2>Partners</h2>
            <div className="sponsor-grid">
              {sponsors.map((sponsor) => (
                <motion.div
                  variants={itemVariants}
                  whileHover={{ y: -6, scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                  className="sponsor-item"
                  key={sponsor.name}
                >
                  <Image
                    src={sponsor.image}
                    alt={sponsor.name}
                    width={220}
                    height={90}
                    className="contain"
                  />
                </motion.div>
              ))}
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <p>Contacts: atstaff@u.sogang.ac.kr</p>
          <p>Copyright 2026. Sogang Art With Impact. All rights reserved.</p>
          <div className="footer-logos">
            {footerLogos.map((logo) => (
              <Image
                src={logo}
                alt="footer logo"
                key={logo}
                width={150}
                height={44}
                className="contain"
              />
            ))}
          </div>
        </div>
      </footer>

      <ScrollLink to="hero" smooth duration={500} className="back-to-top" aria-label="back to top">
        <ArrowUp size={18} />
      </ScrollLink>
    </>
  );
}
