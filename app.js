const { useEffect, useMemo, useState } = React;

const TICKER = "$PMS";
const CA = "986gwirKGmeBwQCSK1NU9vyMsB89TEM7wbshWV3Cpimp";
const BUY_LINK = "https://pimpfun.app/pulse/986gwirKGmeBwQCSK1NU9vyMsB89TEM7wbshWV3Cpimp";
const SOCIALS = [
  { label: "X", href: "https://x.com/shrimpypoos" },
  { label: "Telegram", href: "https://t.me/pimpmyshrimp" },
  { label: "PimpFun", href: "https://pimpfun.app/pulse/986gwirKGmeBwQCSK1NU9vyMsB89TEM7wbshWV3Cpimp" }
];

const slogans = [
  "MTV nostalgia meets Solana speed. Pimp the shrimp, pump the memes.",
  "Sexiest degen shrimp you will ever meet. Drip level: illegal.",
  "Reflections, buybacks, and a crustacean with more swagger than you.",
  "Built for meme lords, fueled by shrimp lore, launched on pimpfun.",
  "Pimp My Ride energy, but for your wallet and your timeline."
];

const facts = [
  "Shrimp have hearts in their heads. So does this chart.",
  "A shrimp can swim backward. We only do moonward.",
  "Shrimp can snap louder than a gun. So can our memes.",
  "Shrimp glow in the dark. " + TICKER + " glows on your timeline."
];

const tokenomics = [
  { label: "Reflections", value: "40%", detail: "Auto rewards to holders." },
  { label: "Buyback", value: "35%", detail: "Auto flex. Auto pump." },
  { label: "Deployer", value: "25%", detail: "Keeps the tank clean." }
];

const powerMoves = [
  {
    title: "MTV Makeover",
    desc: "We took the Pimp My Ride vibe and put rims on a shrimp."
  },
  {
    title: "Solana Speed",
    desc: "Fast swaps, low fees, and enough gas left for a cocktail."
  },
  {
    title: "Meme Magnet",
    desc: "Built to farm attention, likes, and full-blown degen energy."
  },
  {
    title: "Reflection Party",
    desc: "Hold the shrimp, watch the drip. Simple as that."
  }
];

const galleryImages = [
  "images/photo_2025-12-28_23-45-06.jpg",
  "images/photo_2025-12-28_23-45-32.jpg",
  "images/photo_2025-12-28_23-49-26.jpg",
  "images/photo_2025-12-28_23-49-39.jpg",
  "images/photo_2025-12-28_23-53-28.jpg"
];

const steps = [
  "Open the pimpfun launch page and connect your wallet.",
  "Grab " + TICKER + " and join the shrimp dynasty.",
  "Hold for reflections and flex on your timeline."
];

const cars = [
  {
    name: "Shrimp Sedan",
    before: "images/car1 before.png",
    after: "images/car1 after.png"
  },
  {
    name: "Crustacean Coupe",
    before: "images/car2 before.png",
    after: "images/car2 after.png"
  }
];

function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function useOscillatingValue(min, max, speedMs) {
  const [value, setValue] = useState(min);

  useEffect(() => {
    let direction = 1;
    const id = setInterval(() => {
      setValue((prev) => {
        const next = prev + direction * 3;
        if (next >= max) {
          direction = -1;
          return max;
        }
        if (next <= min) {
          direction = 1;
          return min;
        }
        return next;
      });
    }, speedMs);
    return () => clearInterval(id);
  }, [min, max, speedMs]);

  return value;
}

function App() {
  const [sloganIndex, setSloganIndex] = useState(0);
  const [fact, setFact] = useState(facts[0]);
  const [copied, setCopied] = useState(false);
  const [gallerySeed, setGallerySeed] = useState(0);
  const [slider, setSlider] = useState(55);
  const [neon, setNeon] = useState(true);
  const [gold, setGold] = useState(false);
  const [bubble, setBubble] = useState(true);
  const [carIndex, setCarIndex] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const hypeLevel = useOscillatingValue(72, 100, 120);

  useEffect(() => {
    const id = setInterval(() => {
      setSloganIndex((prev) => (prev + 1) % slogans.length);
    }, 3200);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(id);
  }, [copied]);

  const gallery = useMemo(() => shuffle(galleryImages), [gallerySeed]);

  const spiceFact = () => {
    const next = facts[Math.floor(Math.random() * facts.length)];
    setFact(next);
  };

  const copyCa = async () => {
    try {
      await navigator.clipboard.writeText(CA);
      setCopied(true);
    } catch (err) {
      setCopied(false);
      alert("Copy failed. Manual copy: " + CA);
    }
  };

  const launchCustomizer = () => {
    setShowModal(true);
  };

  const currentCar = cars[carIndex];

  return (
    <div className="page">
      {showModal && (
        <div className="modal-overlay" role="dialog" aria-modal="true">
          <div className="modal">
            <div className="modal-badge">Coming Soon</div>
            <h3>Shrimp Ride Pimp Lab</h3>
            <p>
              The full customizer is cooking. More rides, more mods, more shrimp.
              Drop your wallet, not your standards.
            </p>
            <div className="modal-actions">
              <a className="btn btn-hot" href={BUY_LINK} target="_blank" rel="noreferrer">
                Buy {TICKER}
              </a>
              <button className="btn" onClick={() => setShowModal(false)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
      <header className="nav">
        <div className="logo">
          Pimp My Shrimp <span className="logo-ticker">{TICKER}</span>
        </div>
        <nav className="nav-links">
          <a href="#about">About</a>
          <a href="#tokenomics">Tokenomics</a>
          <a href="#lab">Pimp Lab</a>
          <a href="#gallery">Drip</a>
          <a href="#buy">Buy</a>
          <a href="#socials">Socials</a>
        </nav>
        <a className="btn btn-hot" href={BUY_LINK} target="_blank" rel="noreferrer">
          Buy on pimpfun
        </a>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="sticker">Solana memecoin with MTV energy</div>
          <h1>MAKEOVER YOUR BAG WITH {TICKER}</h1>
          <p>{slogans[sloganIndex]}</p>
          <div className="hero-actions">
            <a className="btn btn-hot" href={BUY_LINK} target="_blank" rel="noreferrer">
              Ape the shrimp
            </a>
            <button className="btn" onClick={spiceFact}>Spice the shrimp</button>
          </div>
          <div className="hero-card">
            <div className="fact">{fact}</div>
            <div className="stat-strip">
              <div className="stat">
                <div className="stat-label">Ticker</div>
                <div className="stat-value">{TICKER}</div>
              </div>
              <div className="stat">
                <div className="stat-label">Chain</div>
                <div className="stat-value">Solana</div>
              </div>
              <div className="stat">
                <div className="stat-label">Hype Level</div>
                <div className="stat-value">{hypeLevel}%</div>
              </div>
            </div>
            <div className="copy-row">
              <span className="copy-label">CA:</span>
              <span className="copy-value">{CA}</span>
              <button className="btn btn-ghost" onClick={copyCa}>
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          </div>
        </div>
        <div className="hero-media">
          <span className="badge pulse">Main Shrimp Energy</span>
          <img src="images/main.jpg" alt="Pimp My Shrimp main art" />
        </div>
      </section>

      <div className="ticker">
        <span>
          {TICKER} | SEXIEST DEGEN SHRIMP ON SOLANA | REFLECTIONS 40% | BUYBACK 35% | DEPLOYER 25% |
        </span>
        <span>
          {TICKER} | SEXIEST DEGEN SHRIMP ON SOLANA | REFLECTIONS 40% | BUYBACK 35% | DEPLOYER 25% |
        </span>
      </div>

      <section className="section" id="about">
        <h2 className="section-title">About Pimp My Shrimp</h2>
        <p className="section-subtitle">
          Y'all remember Pimp My Ride on MTV? This is PIMP MY SHRIMP on Solana. The
          sexiest, most degen shrimp you will ever meet. Launched via pimpfun and
          designed to steal your attention and your heart.
        </p>
        <div className="card-grid">
          {powerMoves.map((move) => (
            <div className="card" key={move.title}>
              <h3>{move.title}</h3>
              <p>{move.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="tokenomics">
        <div className="section-split">
          <div>
            <h2 className="section-title">Tokenomics</h2>
            <p className="section-subtitle">
              Creator fees distributed as reflections, buybacks, and deployer support.
              The shrimp economy is simple: drip in, flex out.
            </p>
          </div>
          <div className="tokenomics">
            {tokenomics.map((item) => (
              <div className="token" key={item.label}>
                <h4>{item.label}</h4>
                <div className="value">{item.value}</div>
                <p>{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section lab" id="lab">
        <div className="section-split">
          <div>
            <h2 className="section-title">Shrimp Ride Pimp Lab</h2>
            <p className="section-subtitle">
              Prototype simulator: slide the makeover, stack the mods, and preview the
              shrimp ride. The full customizer drops soon.
            </p>
          </div>
          <button className="btn btn-hot" onClick={launchCustomizer}>
            Launch full customizer
          </button>
        </div>
        <div className="simulator">
          <div className="sim-controls">
            <div className="control-group">
              <div className="control-title">Makeover intensity</div>
              <input
                type="range"
                min="0"
                max="100"
                value={slider}
                onChange={(event) => setSlider(Number(event.target.value))}
              />
            </div>
            <div className="control-group">
              <div className="control-title">Pick a ride</div>
              <div className="toggle-grid">
                {cars.map((car, index) => (
                  <button
                    key={car.name}
                    className={`toggle ${carIndex === index ? "active" : ""}`}
                    onClick={() => setCarIndex(index)}
                  >
                    {car.name}
                  </button>
                ))}
              </div>
            </div>
            <div className="control-group">
              <div className="control-title">Pimp mods</div>
              <div className="toggle-grid">
                <button
                  className={`toggle ${neon ? "active" : ""}`}
                  onClick={() => setNeon((prev) => !prev)}
                >
                  Neon Underglow
                </button>
                <button
                  className={`toggle ${gold ? "active" : ""}`}
                  onClick={() => setGold((prev) => !prev)}
                >
                  Gold Rims
                </button>
                <button
                  className={`toggle ${bubble ? "active" : ""}`}
                  onClick={() => setBubble((prev) => !prev)}
                >
                  Bubble Jets
                </button>
              </div>
            </div>
            <div className="control-group">
              <div className="control-title">Instant flex</div>
              <div className="toggle-grid">
                <button className="toggle active" onClick={() => setSlider(100)}>
                  Pimp it
                </button>
                <button className="toggle" onClick={() => setSlider(0)}>
                  Stock it
                </button>
              </div>
            </div>
            <div className="control-group">
              <div className="control-title">Status</div>
              <div className="status-pill">Prototype only · Coming soon</div>
            </div>
          </div>
          <div className={`sim-preview ${neon ? "neon" : ""} ${gold ? "gold" : ""} ${bubble ? "bubble" : ""}`}>
            <img
              className="sim-sizing"
              src={encodeURI(currentCar.before)}
              alt=""
              aria-hidden="true"
            />
            <div className="preview-layer before">
              <img src={encodeURI(currentCar.before)} alt={`${currentCar.name} before`} />
              <span className="label">Before</span>
            </div>
            <div
              className="preview-layer after"
              style={{ clipPath: `inset(0 ${100 - slider}% 0 0)` }}
            >
              <img src={encodeURI(currentCar.after)} alt={`${currentCar.name} after`} />
              <span className="label">After</span>
            </div>
            <div className="preview-meter">
              <span>Drip {slider}%</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="gallery">
        <div className="section-split">
          <div>
            <h2 className="section-title">Shrimp Drip Gallery</h2>
            <p className="section-subtitle">
              Proof of shrimp: loud, glossy, and ready for a Solana mainnet shoot.
              Tap any image and feel the drip.
            </p>
          </div>
          <button className="btn btn-ghost" onClick={() => setGallerySeed(Math.random())}>
            Remix the drip
          </button>
        </div>
        <div className="gallery">
          {gallery.map((src) => (
            <img key={src} src={src} alt="Pimp My Shrimp gallery" />
          ))}
        </div>
      </section>

      <section className="section buy" id="buy">
        <div className="buy-box">
          <h2 className="section-title">How to Buy</h2>
          <p className="section-subtitle">
            This shrimp does not wait. Grab it on pimpfun, flex your bag, and
            collect reflections while the memes do the talking.
          </p>
          <div className="steps">
            {steps.map((step, index) => (
              <div className="step" key={step}>
                <div className="step-count">0{index + 1}</div>
                <div className="step-text">{step}</div>
              </div>
            ))}
          </div>
          <div className="hero-actions">
            <a className="btn btn-hot" href={BUY_LINK} target="_blank" rel="noreferrer">
              Buy {TICKER} now
            </a>
            <a className="btn" href="#socials">Join the shrimp pit</a>
          </div>
        </div>
      </section>

      <section className="section socials" id="socials">
        <h2 className="section-title">Shrimp Socials</h2>
        <p className="section-subtitle">
          The community is the engine. Pull up, meme hard, and do not let the
          shrimp swim alone.
        </p>
        <div className="social-grid">
          {SOCIALS.map((social) => (
            <a key={social.label} className="social-card" href={social.href} target="_blank" rel="noreferrer">
              <div className="social-title">{social.label}</div>
              <div className="social-link">{social.href.replace("https://", "")}</div>
            </a>
          ))}
        </div>
      </section>

      <section className="cta">
        <div className="cta-box">
          <h2 className="section-title">Ready to Pimp Your Bag?</h2>
          <p>
            Buy {TICKER}, flex with the shrimp, and let reflections drip while you
            meme in peace. This is not financial advice. This is shrimp advice.
          </p>
          <div className="hero-actions" style={{ justifyContent: "center" }}>
            <a className="btn btn-hot" href={BUY_LINK} target="_blank" rel="noreferrer">
              Buy via pimpfun
            </a>
            <button className="btn" onClick={copyCa}>
              Copy CA
            </button>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div>{TICKER} Token | Pimp My Shrimp on Solana</div>
        <div>CA: {CA}</div>
        <div>Built for memes. Powered by Solana. No financial advice.</div>
      </footer>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
