import React from 'react';
import { ArrowDown, ExternalLink, KeyRound, Clock, Crown, Sparkles } from 'lucide-react';

export default function App() {
  const games = [
    {
      id: 1,
      numberLabel: "01",
      tag: "PERSONALITY",
      name: "WHO ARE YOU?",
      description: "Answer a few fun, relatable questions and discover your very own Wonderland Engineer identity.",
      buttonText: "ENTER →",
      url: "https://who-are-you-quiz.vercel.app/",
      icon: KeyRound,
      suitSymbol: "♠",
      suitColor: "suit-dark",
    },
    {
      id: 2,
      numberLabel: "02",
      tag: "30 SECOND CHALLENGE",
      name: "MAD HATTER'S RACE",
      description: "Tap the WIE logo, dodge the wrong icons, and race against the clock to get the highest score.",
      buttonText: "ENTER →",
      url: "https://maheenmallik0512-ops.github.io/mad-hatters-race/",
      icon: Clock,
      suitSymbol: "♣",
      suitColor: "suit-dark",
    },
    {
      id: 3,
      numberLabel: "03",
      tag: "TECH CHALLENGE",
      name: "THE QUEENS' DARE",
      description: "Spin the Queen's wheel and take on a fun engineering or technology challenge.",
      buttonText: "ENTER →",
      url: "https://game3-rho-pied.vercel.app/",
      icon: Crown,
      suitSymbol: "♥",
      suitColor: "suit-red",
    },
  ];

  const handleEnterWonderland = (e) => {
    e.preventDefault();
    const gamesSection = document.getElementById('games');
    if (gamesSection) {
      gamesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="wonderland-wrapper">
      {/* Top Navbar */}
      <header className="navbar">
        <div className="brand-badge">
          <span className="badge-suit">♠</span>
          <span className="badge-text">WIE WONDERLAND</span>
          <span className="badge-suit suit-red">♥</span>
        </div>
      </header>

      <main className="main-content">
        {/* HERO SECTION - Cinematic Storybook Portal */}
        <section className="hero-section">
          {/* Floating Card Suits & Magical Elements Background */}
          <div className="hero-floating-elements" aria-hidden="true">
            <span className="float-item float-1">♠</span>
            <span className="float-item float-2 suit-red">♥</span>
            <span className="float-item float-3">♣</span>
            <span className="float-item float-4 suit-red">♦</span>
            <span className="float-item float-5">👑</span>
            <span className="float-item float-6">✨</span>
            <span className="float-item float-7">🕰️</span>
          </div>

          <div className="hero-portal-glow" aria-hidden="true"></div>

          <div className="container hero-content">
            <div className="hero-eyebrow">
              <span className="eyebrow-line"></span>
              <span>WOMEN IN ENGINEERING</span>
              <span className="eyebrow-line"></span>
            </div>

            <h1 className="hero-title">
              Welcome to <span className="hero-highlight">WIE Wonderland</span>
            </h1>

            <p className="hero-tagline">Where curiosity leads the way.</p>
            <p className="hero-subtext">Three challenges. Three paths. One adventure.</p>

            <a 
              href="#games" 
              onClick={handleEnterWonderland} 
              className="btn-wonderland-cta"
              id="enter-wonderland-cta"
            >
              ENTER WONDERLAND ↓
            </a>
          </div>

          {/* Organic Wave / Rabbit Hole Transition Divider */}
          <div className="hero-wave-transition" aria-hidden="true">
            <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
              <path d="M0,32L60,42.7C120,53,240,75,360,80C480,85,600,75,720,58.7C840,43,960,21,1080,21.3C1200,21,1320,43,1380,53.3L1440,64L1440,120L1380,120C1320,120,1200,120,1080,120C960,120,840,120,720,120C600,120,480,120,360,120C240,120,120,120,60,120L0,120Z" fill="#fdfbf7"></path>
            </svg>
          </div>
        </section>

        {/* BACKGROUND SECTIONS WRAPPER WITH SUBTLE ANIMATED ATMOSPHERE */}
        <div className="content-atmosphere-container">
          {/* Subtle Animated Background Elements */}
          <div className="wonderland-bg-atmosphere" aria-hidden="true">
            <div className="bg-glow bg-glow-1"></div>
            <div className="bg-glow bg-glow-2"></div>
            <div className="bg-glow bg-glow-3"></div>

            <span className="bg-float bg-symbol-1">♠</span>
            <span className="bg-float bg-symbol-2 suit-red">♥</span>
            <span className="bg-float bg-symbol-3">♣</span>
            <span className="bg-float bg-symbol-4 suit-red">♦</span>
            <span className="bg-float bg-sparkle-1">✦</span>
            <span className="bg-float bg-sparkle-2">✦</span>
            <span className="bg-float bg-sparkle-3">✨</span>
            <span className="bg-float bg-card-outline">🂠</span>
          </div>

          {/* SECTION 2 — ABOUT WIE (Storybook Page Card) */}
          <section className="about-section">
            <div className="container">
              <div className="storybook-card">
                <div className="storybook-corner corner-tl">♠</div>
                <div className="storybook-corner corner-tr suit-red">♥</div>
                <div className="storybook-corner corner-bl suit-red">♦</div>
                <div className="storybook-corner corner-br">♣</div>

                <div className="storybook-badge">
                  <Crown size={18} className="storybook-crown" />
                  <span>COMMUNITY PORTAL</span>
                </div>

                <h2 className="storybook-heading">Who is WIE?</h2>

                <p className="storybook-text">
                  Women in Engineering (WIE) is a community built to connect, inspire, and empower students in engineering and technology. Through events, experiences, and shared learning, we create a space where ideas, friendships, and opportunities can grow.
                </p>

                <div className="storybook-quote">
                  <Sparkles size={16} className="quote-sparkle" />
                  <span>Today, Wonderland is yours to explore.</span>
                  <Sparkles size={16} className="quote-sparkle" />
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 3 — GAME SELECTION (Three Doors Into Wonderland) */}
          <section className="games-section" id="games">
            <div className="container">
              <div className="section-header">
                <div className="header-suit-bar" aria-hidden="true">
                  <span>♠</span> <span className="suit-red">♥</span> <span>♣</span> <span className="suit-red">♦</span>
                </div>
                <h2 className="section-title">Choose Your Adventure</h2>
                <p className="section-subtitle">
                  Three challenges await. Which one will you enter?
                </p>
              </div>

              <div className="doors-grid">
                {games.map((game) => {
                  const IconComponent = game.icon;
                  return (
                    <article className="door-card" key={game.id} id={`game-card-${game.id}`}>
                      <div className="door-card-header">
                        <span className="door-number">{game.numberLabel}</span>
                        <span className="door-tag">{game.tag}</span>
                      </div>

                      <div className="door-visual-frame">
                        <div className="door-icon-circle">
                          <IconComponent size={28} />
                        </div>
                        <span className={`door-suit ${game.suitColor}`}>{game.suitSymbol}</span>
                      </div>

                      <h3 className="door-title">{game.name}</h3>
                      <p className="door-description">{game.description}</p>

                      <a
                        href={game.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-door-enter"
                        id={`play-game-${game.id}`}
                      >
                        {game.buttonText}
                      </a>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* FOOTER - Minimal Wonderland Finish */}
      <footer className="footer">
        <div className="container">
          <div className="footer-suits" aria-hidden="true">
            <span>♠</span> <span className="suit-red">♥</span> <span>👑</span> <span className="suit-red">♦</span> <span>♣</span>
          </div>
          <div className="footer-brand">
            WIE | Women in Engineering
          </div>
          <div className="footer-subtext">
            Made for WIE Icebreakers Day 💜
          </div>
        </div>
      </footer>
    </div>
  );
}
