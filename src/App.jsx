import React from 'react';
import { KeyRound, Clock, Crown, Sparkles } from 'lucide-react';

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
      suitSymbol: "♥",
      suitColor: "suit-red",
      cardRank: "A",
      cardTheme: "card-parchment",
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
      suitSymbol: "♠",
      suitColor: "suit-dark",
      cardRank: "K",
      cardTheme: "card-emerald",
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
      suitSymbol: "♦",
      suitColor: "suit-gold",
      cardRank: "Q",
      cardTheme: "card-maroon",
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
      {/* Top Header Navbar */}
      <header className="navbar">
        <div className="navbar-container">
          <div className="nav-logo">
            <svg viewBox="0 0 100 100" className="nav-icon" width="32" height="32">
              <circle cx="50" cy="50" r="46" fill="#ffffff" opacity="0.95" />
              <path d="M50 18 C30 18 24 34 24 44 C24 58 36 68 44 80 L56 80 C64 68 76 58 76 44 C76 34 70 18 50 18 Z" fill="#2e1065" />
              <circle cx="50" cy="40" r="12" fill="#d97706" />
            </svg>
            <span className="nav-brand-title">IEEE WIE · BPDC</span>
          </div>
          <div className="brand-badge">
            <span className="badge-suit">♠</span>
            <span className="badge-text">WIE WONDERLAND</span>
            <span className="badge-suit suit-red">♥</span>
          </div>
        </div>
      </header>

      <main className="main-content">
        {/* HERO SECTION - Hedge Portal & Fairytale Sky Backdrop */}
        <section className="hero-section">
          {/* Hedge Wall Background Layer */}
          <div className="hero-hedge-bg" aria-hidden="true"></div>

          {/* Circular Sky Portal Arch */}
          <div className="hero-sky-portal" aria-hidden="true">
            <div className="sky-portal-inner"></div>
            <div className="portal-rose-wreath"></div>
          </div>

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
        </section>

        {/* BACKGROUND SECTIONS WRAPPER WITH PLAYING CARDS & ATMOSPHERE */}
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

          {/* SECTION 3 — GAME SELECTION (Playing Cards Fan into Wonderland) */}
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

              {/* Physical Fanned Playing Cards Display */}
              <div className="doors-grid playing-cards-fan">
                {games.map((game) => {
                  const IconComponent = game.icon;
                  return (
                    <article className={`door-card playing-card ${game.cardTheme}`} key={game.id} id={`game-card-${game.id}`}>
                      {/* Top Left Card Index */}
                      <div className="playing-card-corner corner-top-left">
                        <span className="card-rank">{game.cardRank}</span>
                        <span className={`card-suit-icon ${game.suitColor}`}>{game.suitSymbol}</span>
                      </div>

                      {/* Top Right Tag & Number */}
                      <div className="door-card-header">
                        <span className="door-number">{game.numberLabel}</span>
                        <span className="door-tag">{game.tag}</span>
                      </div>

                      {/* Emblem / Icon Frame */}
                      <div className="door-visual-frame">
                        <div className="door-icon-circle">
                          <IconComponent size={28} />
                        </div>
                        <span className={`door-suit ${game.suitColor}`}>{game.suitSymbol}</span>
                      </div>

                      {/* Playing Card Body Content */}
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

                      {/* Bottom Right Card Index (Inverted) */}
                      <div className="playing-card-corner corner-bottom-right">
                        <span className="card-rank">{game.cardRank}</span>
                        <span className={`card-suit-icon ${game.suitColor}`}>{game.suitSymbol}</span>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Status Bar & Golden Pill CTA Matching Reference UI */}
              <div className="card-drawn-footer">
                <div className="card-drawn-label">
                  <span className="drawn-dot"></span>
                  CARD DRAWN — MAD HATTER'S RACE
                  <span className="drawn-dot"></span>
                </div>
                <a 
                  href="#games" 
                  onClick={handleEnterWonderland} 
                  className="btn-drawn-cta"
                >
                  DRAW A CARD TO BEGIN
                </a>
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

