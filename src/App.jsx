import React from 'react';
import { Sparkles, Timer, Crown, ExternalLink, ArrowDown } from 'lucide-react';

export default function App() {
  const games = [
    {
      id: 1,
      numberLabel: "GAME 1",
      tag: "PERSONALITY",
      name: "Who Are You?",
      description: "Answer a few fun, relatable questions and discover your very own Wonderland Engineer identity.",
      buttonText: "PLAY GAME",
      url: "https://who-are-you-quiz.vercel.app/",
      icon: Sparkles,
    },
    {
      id: 2,
      numberLabel: "GAME 2",
      tag: "30 SECOND CHALLENGE",
      name: "Mad Hatter's Race",
      description: "Tap the WIE logo, dodge the wrong icons, and race against the clock to get the highest score.",
      buttonText: "PLAY GAME",
      url: "https://maheenmallik0512-ops.github.io/mad-hatters-race/",
      icon: Timer,
    },
    {
      id: 3,
      numberLabel: "GAME 3",
      tag: "TECH CHALLENGE",
      name: "The Queens' Dare",
      description: "Spin the Queen's wheel and take on a fun engineering or technology challenge.",
      buttonText: "PLAY GAME",
      url: "https://game3-rho-pied.vercel.app/",
      icon: Crown,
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
    <div className="page-wrapper">
      {/* Top Brand Banner */}
      <header className="navbar">
        <div className="brand-badge">
          <span className="crown-icon">👑</span> WIE WONDERLAND
        </div>
      </header>

      <main>
        {/* SECTION 1 — HERO */}
        <section className="hero-section">
          <div className="container">
            <div className="hero-card-decoration">
              <span>Women in Engineering</span>
            </div>
            
            <h1 className="hero-title">
              Welcome to WIE Wonderland <span className="hero-title-crown">👑</span>
            </h1>

            <p className="hero-subtitle">
              Step into Wonderland, meet your fellow engineers, and take on a few challenges along the way.
            </p>

            <a 
              href="#games" 
              onClick={handleEnterWonderland} 
              className="btn-primary"
              id="enter-wonderland-cta"
            >
              ENTER WONDERLAND
              <ArrowDown size={18} />
            </a>
          </div>
        </section>

        {/* SECTION 2 — ABOUT WIE */}
        <section className="about-section">
          <div className="container">
            <div className="about-card">
              <h2 className="about-heading">
                Welcome to WIE
              </h2>

              <p className="about-text">
                Women in Engineering (WIE) is a community built to connect, inspire, and empower students in engineering and technology. Through events, experiences, and shared learning, we create a space where ideas, friendships, and opportunities can grow.
              </p>

              <div className="about-tagline">
                Today, Wonderland is yours to explore. ✨
              </div>
            </div>
          </div>
        </section>

        <div className="section-divider" aria-hidden="true"></div>

        {/* SECTION 3 — GAME SELECTION */}
        <section className="games-section" id="games">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Ready to Enter Wonderland?</h2>
              <p className="section-subtitle">
                Choose your challenge and see where the adventure takes you.
              </p>
            </div>

            <div className="games-grid">
              {games.map((game) => {
                const IconComponent = game.icon;
                return (
                  <article className="game-card" key={game.id} id={`game-card-${game.id}`}>
                    <div>
                      <div className="game-card-top">
                        <span className="game-number-badge">{game.numberLabel}</span>
                        <span className="game-tag-badge">{game.tag}</span>
                      </div>

                      <div className="game-icon-wrapper">
                        <IconComponent size={28} />
                      </div>

                      <h3 className="game-name">{game.name}</h3>

                      <p className="game-description">{game.description}</p>
                    </div>

                    <a
                      href={game.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-game-play"
                      id={`play-game-${game.id}`}
                    >
                      {game.buttonText}
                      <ExternalLink size={16} />
                    </a>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* SECTION 4 — FOOTER */}
      <footer className="footer">
        <div className="container">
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
