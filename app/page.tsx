"use client";

import Link from "next/link";
import {
  Brain,
  Mic,
  BarChart3,
  ArrowRight,
  Sparkles,
  Check,
  FileText,
  Target,
  Zap,
  ChevronDown,
  LayoutDashboard,
  AudioLines,
  CircleCheck,
} from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: Brain,
    title: "AI Mock Interviews",
    description:
      "Practice role-specific interview questions tailored to your experience level.",
  },
  {
    icon: Mic,
    title: "Voice Practice",
    description:
      "Listen to interview questions and practice speaking in supported browsers.",
  },
  {
    icon: Target,
    title: "Personalized Feedback",
    description:
      "Discover your strengths, identify weaknesses and improve your answers.",
  },
  {
    icon: BarChart3,
    title: "Performance Dashboard",
    description:
      "Track your interview scores and monitor your progress over time.",
  },
  {
    icon: FileText,
    title: "PDF Reports",
    description:
      "Save your interview results, answers and feedback for future reference.",
  },
  {
    icon: Zap,
    title: "Backup Practice Mode",
    description:
      "Continue practicing with built-in questions when AI is unavailable.",
  },
];

const steps = [
  {
    number: "01",
    title: "Choose your role",
    description:
      "Enter your target job role and select your experience level.",
  },
  {
    number: "02",
    title: "Take an interview",
    description:
      "Answer three interview questions using your keyboard or voice.",
  },
  {
    number: "03",
    title: "Improve your skills",
    description:
      "Review your feedback and practice again to improve your performance.",
  },
];

const faqs = [
  {
    question: "Is SkillMirror AI free?",
    answer:
      "Yes. The current version offers free interview practice, performance tracking and PDF reports.",
  },
  {
    question: "Can I practice for different job roles?",
    answer:
      "Yes. Enter your preferred job role and choose Beginner, Intermediate or Advanced difficulty.",
  },
  {
    question: "How does AI feedback work?",
    answer:
      "Google Gemini evaluates your interview answers and provides a practice score and improvement suggestions. If AI is unavailable, a basic writing checklist is provided instead.",
  },
  {
    question: "Where is my interview history stored?",
    answer:
      "Your interview history is stored locally in your browser. Clearing browser data may remove your saved history.",
  },
  {
    question: "Do I need a microphone?",
    answer:
      "No. You can type your answers. Voice recognition is optional and depends on browser and microphone support.",
  },
];

export default function Home() {
  return (
    <main className="sm-home">
      <style>{`
        .sm-home {
          background: #070710;
          color: white;
          min-height: 100vh;
          font-family: Arial, Helvetica, sans-serif;
          overflow: hidden;
          line-height: 1.6;
        }

        .sm-home * {
          box-sizing: border-box;
        }

        .sm-home a {
          text-decoration: none;
          color: inherit;
        }

        .sm-home h1,
        .sm-home h2,
        .sm-home h3,
        .sm-home p {
          margin: 0;
        }

        .sm-wrap {
          width: 90%;
          max-width: 1180px;
          margin: auto;
        }

        .sm-nav {
          display: flex;
          align-items: center;
          justify-content: space-between;
          min-height: 84px;
          border-bottom: 1px solid #ffffff12;
          gap: 20px;
        }

        .sm-logo {
          display: flex;
          align-items: center;
          gap: 9px;
          font-size: 23px;
          font-weight: 800;
          letter-spacing: -1px;
        }

        .sm-logo-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 39px;
          height: 39px;
          border-radius: 12px;
          background: linear-gradient(135deg,#a855f7,#4f46e5);
        }

        .sm-purple {
          color: #a78bfa;
        }

        .sm-links {
          display: flex;
          align-items: center;
          gap: 30px;
          font-size: 14px;
          color: #c4c4d9;
        }

        .sm-links a:hover {
          color: #a78bfa;
        }

        .sm-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 15px 25px;
          border-radius: 12px;
          background: linear-gradient(115deg,#9333ea,#4f46e5);
          color: white !important;
          border: 1px solid #ffffff12;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          transition: .25s;
        }

        .sm-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 35px #7c3aed45;
        }

        .sm-secondary {
          background: #ffffff08;
          border: 1px solid #ffffff25;
        }

        .sm-small {
          padding: 11px 19px;
          font-size: 14px;
        }

        .sm-hero {
          position: relative;
          display: grid;
          grid-template-columns: 1.1fr 1fr;
          align-items: center;
          gap: 65px;
          padding: 115px 0;
        }

        .sm-hero::before {
          content: "";
          position: absolute;
          width: 900px;
          height: 700px;
          top: -180px;
          left: -300px;
          background: radial-gradient(
            ellipse,
            #7c3aed20,
            transparent 70%
          );
          pointer-events: none;
        }

        .sm-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #c4b5fd;
          background: #8b5cf615;
          border: 1px solid #8b5cf645;
          border-radius: 50px;
          padding: 8px 16px;
          font-size: 13px;
          font-weight: 600;
          margin-bottom: 25px;
        }

        .sm-home h1 {
          font-size: clamp(43px,5.1vw,74px);
          font-weight: 800;
          letter-spacing: -3px;
          line-height: 1.1;
        }

        .sm-gradient {
          background: linear-gradient(
            100deg,
            #c084fc,
            #818cf8,
            #38bdf8
          );
          background-clip: text;
          -webkit-background-clip: text;
          color: transparent;
        }

        .sm-hero-text {
          color: #aaaac2;
          font-size: 18px;
          max-width: 500px;
          margin-top: 25px !important;
          line-height: 1.8;
        }

        .sm-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
          margin-top: 32px;
        }

        .sm-trust {
          display: flex;
          gap: 20px;
          flex-wrap: wrap;
          margin-top: 22px;
          color: #a1a1bd;
          font-size: 13px;
        }

        .sm-trust span {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .sm-trust svg {
          color: #34d399;
        }

        .sm-preview {
          position: relative;
          background: linear-gradient(
            145deg,
            #19172e,
            #10101c
          );
          border: 1px solid #ffffff20;
          border-radius: 25px;
          padding: 30px;
          box-shadow: 0 20px 100px #6d28d925;
        }

        .sm-preview-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 25px;
        }

        .sm-preview-label {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #c4b5fd;
          font-size: 14px;
          font-weight: 600;
        }

        .sm-live {
          display: flex;
          align-items: center;
          gap: 6px;
          color: #34d399;
          background: #10b98112;
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 12px;
        }

        .sm-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #34d399;
          animation: sm-pulse 1.5s infinite;
        }

        @keyframes sm-pulse {
          50% { opacity: .35; }
        }

        .sm-preview-role {
          color: #aaaac2;
          font-size: 13px;
        }

        .sm-progress {
          background: #ffffff10;
          height: 6px;
          border-radius: 10px;
          margin: 18px 0 25px;
          overflow: hidden;
        }

        .sm-progress div {
          background: linear-gradient(90deg,#a855f7,#38bdf8);
          height: 100%;
          width: 66%;
          border-radius: 10px;
        }

        .sm-question {
          font-size: 21px;
          line-height: 1.5;
          font-weight: 600;
          margin: 12px 0 22px !important;
        }

        .sm-wave {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 5px;
          height: 95px;
          background: #080814;
          border: 1px solid #ffffff10;
          border-radius: 15px;
          margin: 18px 0;
        }

        .sm-wave span {
          width: 4px;
          height: 12px;
          background: linear-gradient(#c084fc,#6366f1);
          border-radius: 10px;
          animation: sm-wave-animation 1.1s ease-in-out infinite;
        }

        @keyframes sm-wave-animation {
          0%,100% { transform: scaleY(.5); }
          50% { transform: scaleY(1.2); }
        }

        .sm-mini-result {
          padding: 17px;
          background: #ffffff05;
          border: 1px solid #ffffff10;
          border-radius: 14px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
        }

        .sm-mini-result strong {
          color: #34d399;
          font-size: 22px;
        }

        .sm-muted {
          color: #a1a1bb;
          font-size: 13px;
        }

        .sm-section {
          padding: 85px 0;
          scroll-margin-top: 20px;
        }

        .sm-heading {
          text-align: center;
          margin-bottom: 50px;
        }

        .sm-eyebrow {
          color: #a78bfa;
          text-transform: uppercase;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 2px;
          margin-bottom: 12px !important;
        }

        .sm-heading h2 {
          font-size: clamp(30px,4vw,46px);
          line-height: 1.2;
          letter-spacing: -1.5px;
          margin-bottom: 15px;
        }

        .sm-heading p:last-child {
          color: #a1a1bb;
          font-size: 16px;
        }

        .sm-grid {
          display: grid;
          grid-template-columns: repeat(3,1fr);
          gap: 20px;
        }

        .sm-card {
          background: linear-gradient(145deg,#12121f,#0e0e19);
          border: 1px solid #ffffff12;
          padding: 30px;
          border-radius: 20px;
          transition: .3s;
        }

        .sm-card:hover {
          transform: translateY(-5px);
          border-color: #8b5cf670;
          box-shadow: 0 15px 45px #7c3aed12;
        }

        .sm-card-icon {
          width: 52px;
          height: 52px;
          border-radius: 15px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #8b5cf615;
          color: #a78bfa;
          margin-bottom: 22px;
        }

        .sm-card h3 {
          font-size: 20px;
          margin-bottom: 10px;
        }

        .sm-card p {
          color: #a1a1bb;
          font-size: 15px;
          line-height: 1.75;
        }

        .sm-step-number {
          font-size: 46px;
          font-weight: 800;
          color: #a78bfa;
          margin-bottom: 12px;
        }

        .sm-pricing {
          max-width: 830px;
          margin: auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
        }

        .sm-plan {
          padding: 35px;
          border-radius: 22px;
          background: #11111e;
          border: 1px solid #ffffff18;
        }

        .sm-pro {
          background: linear-gradient(150deg,#241442,#11111e);
          border: 1px solid #8b5cf6;
        }

        .sm-plan h3 {
          font-size: 24px;
        }

        .sm-price {
          font-size: 48px;
          font-weight: 800;
          margin: 15px 0;
        }

        .sm-price span {
          font-size: 15px;
          color: #a1a1bb;
          font-weight: 400;
        }

        .sm-plan ul {
          padding: 0;
          margin: 25px 0;
          list-style: none;
        }

        .sm-plan li {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 15px;
          margin-bottom: 15px;
          color: #d4d4e6;
        }

        .sm-plan li svg {
          color: #34d399;
          flex-shrink: 0;
        }

        .sm-plan .sm-btn {
          width: 100%;
        }

        .sm-soon {
          padding: 15px;
          border-radius: 12px;
          text-align: center;
          background: #8b5cf61a;
          color: #c4b5fd;
          font-weight: 600;
        }

        .sm-faq {
          max-width: 820px;
          margin: auto;
        }

        .sm-faq details {
          border: 1px solid #ffffff14;
          background: #10101c;
          padding: 20px 24px;
          border-radius: 14px;
          margin-bottom: 14px;
        }

        .sm-faq summary {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          cursor: pointer;
          font-weight: 600;
          list-style: none;
        }

        .sm-faq summary::-webkit-details-marker {
          display: none;
        }

        .sm-faq details[open] svg {
          transform: rotate(180deg);
        }

        .sm-faq p {
          margin-top: 15px;
          color: #a1a1bb;
          font-size: 15px;
        }

        .sm-cta {
          background: radial-gradient(
            ellipse at top,
            #4c1d9560,
            #121020
          );
          border: 1px solid #8b5cf645;
          border-radius: 28px;
          text-align: center;
          padding: 70px 25px;
          margin-bottom: 80px;
        }

        .sm-cta h2 {
          font-size: clamp(30px,4vw,45px);
          line-height: 1.2;
          margin-bottom: 16px;
        }

        .sm-cta p {
          color: #b5b5cf;
          margin-bottom: 28px;
        }

        .sm-footer {
          border-top: 1px solid #ffffff12;
          padding: 32px 0;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 20px;
          color: #9999b5;
          font-size: 13px;
        }

        .sm-footer-links {
          display: flex;
          gap: 20px;
        }

        @media(max-width:900px) {
          .sm-hero {
            grid-template-columns: 1fr;
            text-align: center;
            padding: 75px 0;
          }

          .sm-hero-text {
            margin-left: auto !important;
            margin-right: auto !important;
          }

          .sm-actions,
          .sm-trust {
            justify-content: center;
          }

          .sm-preview {
            max-width: 540px;
            width: 100%;
            margin: auto;
            text-align: left;
          }

          .sm-grid {
            grid-template-columns: repeat(2,1fr);
          }

          .sm-links {
            display: none;
          }
        }

        @media(max-width:600px) {
          .sm-grid,
          .sm-pricing {
            grid-template-columns: 1fr;
          }

          .sm-home h1 {
            letter-spacing: -1.8px;
          }

          .sm-nav {
            min-height: 72px;
          }

          .sm-logo {
            font-size: 19px;
          }

          .sm-logo-icon {
            width: 32px;
            height: 32px;
          }

          .sm-small {
            font-size: 12px;
            padding: 10px 12px;
          }

          .sm-section {
            padding: 55px 0;
          }

          .sm-preview {
            padding: 20px;
          }

          .sm-wave {
            gap: 3px;
          }

          .sm-hero-text {
            font-size: 16px;
          }

          .sm-actions .sm-btn {
            width: 100%;
          }

          .sm-footer {
            justify-content: center;
            text-align: center;
          }
        }

        @media(prefers-reduced-motion:reduce) {
          .sm-home * {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      <div className="sm-wrap">

        {/* NAVIGATION */}

        <nav className="sm-nav">
          <Link href="/" className="sm-logo">
            <span className="sm-logo-icon">
              <Brain size={23} />
            </span>

            <span>
              SkillMirror <span className="sm-purple">AI</span>
            </span>
          </Link>

          <div className="sm-links">
            <a href="#features">Features</a>
            <a href="#how">How it works</a>
            <a href="#pricing">Pricing</a>
            <a href="#faq">FAQ</a>
          </div>

          <Link
            href="/dashboard"
            className="sm-btn sm-small"
          >
            <LayoutDashboard size={17} />
            Dashboard
          </Link>
        </nav>

        {/* HERO */}

        <section className="sm-hero">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
          >
            <div className="sm-badge">
              <Sparkles size={16} />
              Your AI Interview Coach
            </div>

            <h1>
              Practice Today.
              <br />
              <span className="sm-gradient">
                Get Hired
                <br />
                Tomorrow.
              </span>
            </h1>

            <p className="sm-hero-text">
              Prepare for your next job interview with
              personalized AI questions, actionable feedback
              and progress tracking.
            </p>

            <div className="sm-actions">
              <Link href="/practice" className="sm-btn">
                Start Free Interview
                <ArrowRight size={19} />
              </Link>

              <a
                href="#how"
                className="sm-btn sm-secondary"
              >
                How It Works
              </a>
            </div>

            <div className="sm-trust">
              <span>
                <CircleCheck size={15} />
                Free to start
              </span>

              <span>
                <CircleCheck size={15} />
                No sign-up required
              </span>

              <span>
                <CircleCheck size={15} />
                Instant practice
              </span>
            </div>
          </motion.div>

          {/* INTERVIEW PREVIEW */}

          <motion.div
            className="sm-preview"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="sm-preview-top">
              <div className="sm-preview-label">
                <Sparkles size={18} />
                Interview Preview
              </div>

              <div className="sm-live">
                <span className="sm-dot" />
                Demo
              </div>
            </div>

            <div className="sm-preview-role">
              Frontend Developer · Intermediate
            </div>

            <div className="sm-progress">
              <div />
            </div>

            <div className="sm-muted">
              Question 2 of 3
            </div>

            <h3 className="sm-question">
              How would you improve the performance
              of a React application?
            </h3>

            <div className="sm-wave" aria-hidden="true">
              {Array.from({ length: 32 }, (_, i) => (
                <span
                  key={i}
                  style={{
                    height: `${12 + ((i * 17) % 44)}px`,
                    animationDelay: `${i * 0.06}s`,
                  }}
                />
              ))}
            </div>

            <div
              className="sm-muted"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                marginBottom: 20,
              }}
            >
              <AudioLines size={18} />
              Voice practice preview
            </div>

            <div className="sm-mini-result">
              <div>
                <div style={{ fontWeight: 600 }}>
                  Sample performance
                </div>

                <div className="sm-muted">
                  AI feedback preview
                </div>
              </div>

              <strong>8.5/10</strong>
            </div>
          </motion.div>
        </section>

        {/* FEATURES */}

        <section id="features" className="sm-section">
          <div className="sm-heading">
            <p className="sm-eyebrow">Features</p>

            <h2>
              Practice smarter.
              <span className="sm-gradient">
                {" "}Interview better.
              </span>
            </h2>

            <p>
              Tools to help you prepare for your next opportunity.
            </p>
          </div>

          <div className="sm-grid">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <article
                  className="sm-card"
                  key={feature.title}
                >
                  <div className="sm-card-icon">
                    <Icon size={27} />
                  </div>

                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </article>
              );
            })}
          </div>
        </section>

        {/* HOW IT WORKS */}

        <section id="how" className="sm-section">
          <div className="sm-heading">
            <p className="sm-eyebrow">How it works</p>

            <h2>
              Three steps to
              <span className="sm-gradient">
                {" "}better interviews
              </span>
            </h2>

            <p>
              Start your preparation in minutes.
            </p>
          </div>

          <div className="sm-grid">
            {steps.map((step) => (
              <article
                key={step.number}
                className="sm-card"
              >
                <div className="sm-step-number">
                  {step.number}
                </div>

                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* PRICING */}

        <section id="pricing" className="sm-section">
          <div className="sm-heading">
            <p className="sm-eyebrow">Pricing</p>

            <h2>
              Start free.
              <span className="sm-gradient">
                {" "}Grow with us.
              </span>
            </h2>

            <p>
              Affordable interview preparation for students
              and job seekers.
            </p>
          </div>

          <div className="sm-pricing">
            <div className="sm-plan">
              <h3>Free</h3>

              <div className="sm-price">
                ₹0 <span>/ month</span>
              </div>

              <p className="sm-muted">
                For students and first-time job seekers.
              </p>

              <ul>
                {[
                  "AI mock interviews subject to availability",
                  "Three questions per interview",
                  "Voice and text practice",
                  "Performance dashboard",
                  "PDF report export",
                ].map((item) => (
                  <li key={item}>
                    <Check size={18} />
                    {item}
                  </li>
                ))}
              </ul>

              <Link href="/practice" className="sm-btn">
                Start for Free
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="sm-plan sm-pro">
              <h3>
                Pro <span className="sm-purple">✦</span>
              </h3>

              <div className="sm-price">
                ₹299 <span>/ month</span>
              </div>

              <p className="sm-muted">
                Planned subscription for advanced preparation.
              </p>

              <ul>
                {[
                  "Extended interview sessions",
                  "Resume-based interview questions",
                  "Company-specific preparation",
                  "Personalized learning roadmap",
                  "Advanced performance analytics",
                ].map((item) => (
                  <li key={item}>
                    <Check size={18} />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="sm-soon">
                Coming Soon
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}

        <section id="faq" className="sm-section">
          <div className="sm-heading">
            <p className="sm-eyebrow">FAQ</p>

            <h2>
              Frequently Asked
              <span className="sm-gradient">
                {" "}Questions
              </span>
            </h2>
          </div>

          <div className="sm-faq">
            {faqs.map((faq) => (
              <details key={faq.question}>
                <summary>
                  {faq.question}
                  <ChevronDown size={20} />
                </summary>

                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        {/* FINAL CTA */}

        <section className="sm-cta">
          <Sparkles
            size={38}
            color="#c4b5fd"
            style={{ marginBottom: 20 }}
          />

          <h2>
            Ready for your next interview?
          </h2>

          <p>
            Build confidence through consistent practice
            and personalized feedback.
          </p>

          <Link href="/practice" className="sm-btn">
            Start Your Interview
            <ArrowRight size={20} />
          </Link>
        </section>

        {/* FOOTER */}

        <footer className="sm-footer">
          <div>
            © 2026 SkillMirror AI
          </div>

          <div className="sm-footer-links">
            <Link href="/practice">Practice</Link>
            <Link href="/dashboard">Dashboard</Link>
            <a href="#pricing">Pricing</a>
          </div>

          <div>
            Powered by Google Gemini
          </div>
        </footer>
      </div>
    </main>
  );
}