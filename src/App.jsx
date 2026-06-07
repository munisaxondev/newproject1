import {
  FiSearch,
  FiChevronDown,
  FiGlobe,
  FiPlay,
  FiVolume2,
  FiMaximize,
  FiArrowRight,
  FiUsers,
  FiAward,
  FiUnlock,
  FiStar,
  FiKey,
} from "react-icons/fi";
import { FaCrown, FaFacebookF, FaTwitter, FaInstagram, FaApple, FaGooglePlay } from "react-icons/fa";
import { HiOutlineBookOpen, HiOutlineLightBulb } from "react-icons/hi";
import "./App.css";

const heroImg = "https://images.unsplash.com/photo-1610484826917-0f101a7bf7f4?w=640&q=80";

const NAV_LINKS = ["Home", "Courses", "Webinar", "Pricing"];

const SUGGESTIONS = [
  "UI UX Design",
  "CSS Fundamental",
  "3D Design Illustration",
  "Website Development",
  "Logo Design",
  "Icon Design",
];

const FEATURES = [
  {
    icon: <FiUsers />,
    title: "Get New Friends",
    text: "You will meet new friends in some of classes that you take. Say hello to them and make friends, it will be so much warm friendship!",
  },
  {
    icon: <FiAward />,
    title: "Expert and Fun Mentor",
    text: "Learn with earnest and don't forget to get relax too. Learn and enjoy the materials or classes with our expert mentors.",
  },
  {
    icon: <FiUnlock />,
    title: "Flexible Access",
    text: "You can access materials or classes easily by our website also mobile. Access it everywhere and everytime, no limit for you to learn!",
  },
];

const COURSES = [
  {
    img: "https://picsum.photos/seed/marketing/400/240",
    videos: "12 Videos",
    category: "Technology",
    title: "Digital Marketing Strategy",
    text: "This course aims to give you deeper understanding of core processes ...",
    mentor: "Joey Piere",
    avatar: "https://i.pravatar.cc/80?img=12",
    featured: true,
  },
  {
    img: "https://picsum.photos/seed/figma/400/240",
    videos: "7 Videos",
    category: "Design",
    title: "Figma Fundamental",
    text: "These lessons and exercises will help you start designing with Figma ...",
    mentor: "Araya Sheila",
    avatar: "https://i.pravatar.cc/80?img=45",
  },
  {
    img: "https://picsum.photos/seed/html/400/240",
    videos: "10 Videos",
    category: "Coding",
    title: "HTML Fundamental",
    text: "Well organized and easy to make you understand tutorials with lots of ...",
    mentor: "Ellisa Ruth",
    avatar: "https://i.pravatar.cc/80?img=32",
  },
  {
    img: "https://picsum.photos/seed/android/400/240",
    videos: "16 Videos",
    category: "Coding",
    title: "Android App Development",
    text: "Take your Android coding skills to the next level, advanced Android app ...",
    mentor: "Wendy Troye",
    avatar: "https://i.pravatar.cc/80?img=15",
  },
];

const PRICING = [
  {
    icon: <FiStar />,
    color: "#2dd4bf",
    name: "Free",
    price: "0",
    features: [
      "Free e-book for every class",
      "Materials update every day",
      "Free download material videos",
      "Unlock 5 material videos",
    ],
    cta: "Your Current Package",
    variant: "outline",
  },
  {
    icon: <FiKey />,
    color: "#5b8def",
    name: "Express",
    price: "75",
    features: [
      "Free e-book for every class",
      "Materials update every day",
      "Free download material videos",
      "Meeting 2 times a week",
      "Unlock 15 material videos",
    ],
    cta: "Buy Express",
    variant: "outline",
  },
  {
    icon: <FaCrown />,
    color: "#f5a623",
    name: "Premium",
    price: "115",
    popular: true,
    features: [
      "Free e-book for every class",
      "Materials update every day",
      "Free download material videos",
      "Private chat with mentor",
      "Meeting 3 times a week",
      "Unlock up to 30 material videos",
      "Unlimited saved class",
    ],
    cta: "Buy Premium",
    variant: "filled",
  },
];

const FOOTER_COLS = [
  { title: "Menu", links: ["Home", "Courses", "Webinar"] },
  { title: "Services", links: ["Materials Update", "Trusted Mentor", "Free E-book", "Meeting"] },
  { title: "Further Information", links: ["Terms & Conditions", "Privacy Policy"] },
  { title: "Apps Download", links: ["Google Play Store", "App Store"] },
];

function Navbar() {
  return (
    <header className="navbar">
      <div className="container nav-inner">
        <a href="#" className="logo">
          Sinauw
        </a>
        <nav className="nav-links">
          {NAV_LINKS.map((link, i) => (
            <a key={link} href="#" className={i === 0 ? "active" : ""}>
              {link}
            </a>
          ))}
        </nav>
        <div className="nav-right">
          <button className="lang">
            Eng <FiGlobe /> <FiChevronDown className="chev" />
          </button>
          <button className="btn btn-red">Login</button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="hero-media">
          <span className="dot dot-a" />
          <span className="dot dot-b" />
          <div className="float-card float-book">
            <HiOutlineBookOpen />
          </div>
          <div className="float-card float-bulb">
            <HiOutlineLightBulb />
          </div>
          <img src={heroImg} alt="Student" className="hero-img" />
          <div className="students-badge">
            <div className="avatars">
              {[5, 8, 16, 24].map((n) => (
                <img key={n} src={`https://i.pravatar.cc/60?img=${n}`} alt="" />
              ))}
              <span className="avatar-more">+</span>
            </div>
            <p>
              More than 80k+
              <br />
              Students <span className="joined">joined!</span>
            </p>
          </div>
        </div>

        <div className="hero-text">
          <h1>
            Grow Your Skills To Advance Your <span>Career Path.</span>
          </h1>
          <p className="hero-sub">We have something big for you who want to level up!</p>

          <div className="search-bar">
            <input type="text" placeholder="What do you want to learn..." />
            <button className="search-btn">
              <FiSearch />
            </button>
          </div>

          <div className="suggestions">
            <p className="sug-label">Suggestions</p>
            <div className="tags">
              {SUGGESTIONS.map((s) => (
                <button key={s} className="tag">
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section className="features">
      <div className="container features-grid">
        {FEATURES.map((f) => (
          <div key={f.title} className="feature">
            <div className="feature-icon">{f.icon}</div>
            <div>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Courses() {
  return (
    <section className="courses">
      <div className="container">
        <div className="section-head">
          <h2>What Do You Want to Learn?</h2>
          <p>Choose the right class as you need. Then enjoy studying.</p>
        </div>

        <div className="course-grid">
          {COURSES.map((c) => (
            <article key={c.title} className="course-card">
              <div className="course-thumb">
                <img src={c.img} alt={c.title} />
                <span className="videos-badge">{c.videos}</span>
              </div>
              <div className="course-body">
                <span className="course-cat">{c.category}</span>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <div className="mentor">
                  <img src={c.avatar} alt={c.mentor} />
                  <div>
                    <strong>{c.mentor}</strong>
                    <span>Mentor</span>
                  </div>
                </div>
                {c.featured && <button className="btn btn-red access-btn">Access Class</button>}
              </div>
            </article>
          ))}
        </div>

        <div className="center">
          <button className="btn btn-outline-red">Show All Classes</button>
        </div>
      </div>
    </section>
  );
}

function Webinar() {
  return (
    <section className="webinar">
      <div className="container">
        <div className="section-head">
          <h2>Live Online Webinar</h2>
          <p>You can stream Webinar live on our apps. Stay update on our Webinar, it's Free!</p>
        </div>

        <div className="player-row">
          <div className="player side">
            <img src="https://picsum.photos/seed/web1/600/360" alt="" />
            <button className="play-btn small">
              <FiPlay />
            </button>
          </div>

          <div className="player main">
            <img src="https://picsum.photos/seed/webmain/900/520" alt="" />
            <div className="player-overlay">
              <span className="player-title">How To Build Portofolio as A Designer</span>
              <button className="play-btn">
                <FiPlay />
              </button>
              <div className="player-controls">
                <div className="progress">
                  <span className="progress-fill" />
                </div>
                <div className="player-meta">
                  <span>0:49 / 3:12</span>
                  <div className="player-actions">
                    <FiVolume2 />
                    <FiMaximize />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="player side">
            <img src="https://picsum.photos/seed/web2/600/360" alt="" />
            <button className="play-btn small">
              <FiPlay />
            </button>
          </div>
        </div>

        <div className="center">
          <a href="#" className="see-more">
            See more webinar videos <FiArrowRight />
          </a>
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section className="pricing">
      <div className="container">
        <div className="section-head">
          <h2>Course Pricing</h2>
          <p>Choose pricing that suits to your need.</p>
        </div>

        <div className="pricing-grid">
          {PRICING.map((p) => (
            <div key={p.name} className={`price-card${p.popular ? " popular" : ""}`}>
              {p.popular && <span className="ribbon">Popular</span>}
              <div className="price-head">
                <span className="price-icon" style={{ color: p.color, background: `${p.color}1f` }}>
                  {p.icon}
                </span>
                <div>
                  <span className="plan-name">{p.name}</span>
                  <div className="plan-price">
                    <span className="cur">$</span>
                    <span className="amount">{p.price}</span>
                    <span className="per">/ month</span>
                  </div>
                </div>
              </div>

              <ul className="price-features">
                {p.features.map((f) => (
                  <li key={f}>
                    <span className="bullet" />
                    {f}
                  </li>
                ))}
              </ul>

              <button className={`btn price-btn ${p.variant === "filled" ? "btn-red" : "btn-outline-red"}`}>
                {p.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Apps() {
  return (
    <section className="apps">
      <div className="container">
        <div className="apps-card">
          <div className="apps-text">
            <h2>Get Our Apps, Now!</h2>
            <p>Reach out our apps everywhere and everytime with Sinauw Mobile Application.</p>
            <div className="store-buttons">
              <button className="store-btn">
                <FaGooglePlay />
                <span>
                  <small>GET IT ON</small>
                  Google Play
                </span>
              </button>
              <button className="store-btn">
                <FaApple />
                <span>
                  <small>Download on the</small>
                  App Store
                </span>
              </button>
            </div>
          </div>
          <div className="apps-visual">
            <img src="https://picsum.photos/seed/appmockup/520/360" alt="App preview" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <a href="#" className="logo">
            Sinauw
          </a>
          <p>Any feedback or questions? Contact us on our social media</p>
          <div className="socials">
            <a href="#">
              <FaFacebookF />
            </a>
            <a href="#">
              <FaTwitter />
            </a>
            <a href="#">
              <FaInstagram />
            </a>
          </div>
        </div>

        {FOOTER_COLS.map((col) => (
          <div key={col.title} className="footer-col">
            <h4>{col.title}</h4>
            <ul>
              {col.links.map((l) => (
                <li key={l}>
                  <a href="#">{l}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="container">
        <p className="copyright">Copyright © 2021 Sinauw. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <Courses />
      <Webinar />
      <Pricing />
      <Apps />
      <Footer />
    </>
  );
}
