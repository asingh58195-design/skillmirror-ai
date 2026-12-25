"use client";

import { useState, useEffect } from "react";
import {
  Trophy,
  Clock,
  Brain,
  TrendingUp,
  ArrowRight,
  LayoutDashboard,
  History,
  Sparkles,
  Trash2,
} from "lucide-react";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type Interview = {
  role: string;
  level: string;
  score: number;
  feedback: string;
  date: string;
  duration: number;
};

export default function Dashboard() {
  const [interviews, setInterviews] = useState<Interview[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("skillmirror_history");

      if (saved) {
        const data = JSON.parse(saved);

        if (Array.isArray(data)) {
          setInterviews(data);
        }
      }
    } catch {
      console.error("Unable to load interview history");
    }

    setReady(true);
  }, []);

  const total = interviews.length;

  const average = total
    ? (
        interviews.reduce((sum, item) => sum + item.score, 0) /
        total
      ).toFixed(1)
    : "0";

  const best = total
    ? Math.max(...interviews.map((item) => item.score))
    : 0;

  const totalSeconds = interviews.reduce(
    (sum, item) => sum + (item.duration || 0),
    0
  );

  const minutes = Math.floor(totalSeconds / 60);

  const chartData = [...interviews]
    .reverse()
    .map((item, index) => ({
      name: "#" + (index + 1),
      score: item.score,
    }));

  function deleteInterview(index: number) {
    if (!window.confirm("Delete this interview report?")) {
      return;
    }

    const updated = interviews.filter((_, i) => i !== index);

    try {
      localStorage.setItem(
        "skillmirror_history",
        JSON.stringify(updated)
      );

      setInterviews(updated);
    } catch {
      alert("Unable to update history.");
    }
  }

  return (
    <main className="dashboard">
      <style>{`
        body {
          margin: 0;
          background: #080811;
        }

        .dashboard {
          min-height: 100vh;
          color: white;
          font-family: Arial, sans-serif;
          padding: 30px 6% 70px;
          background:
            radial-gradient(
              ellipse at top right,
              #21143f,
              #080811 65%
            );
        }

        .dashboard * {
          box-sizing: border-box;
        }

        .container {
          max-width: 1250px;
          margin: auto;
        }

        .dashboard nav {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-bottom: 25px;
          border-bottom: 1px solid #ffffff15;
          gap: 15px;
          flex-wrap: wrap;
        }

        .dashboard a {
          color: inherit;
          text-decoration: none;
        }

        .brand {
          font-size: 26px;
          font-weight: 700;
          letter-spacing: -1px;
        }

        .purple {
          color: #a78bfa;
        }

        .navigation {
          display: flex;
          gap: 25px;
          align-items: center;
          color: #bcbcd3;
          font-size: 15px;
        }

        .navigation a:hover {
          color: white;
        }

        .dashboard .primary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          background: linear-gradient(
            120deg,
            #8b5cf6,
            #5046e5
          );
          color: white;
          padding: 15px 23px;
          border-radius: 12px;
          font-weight: 600;
          transition: 0.3s;
        }

        .dashboard .primary:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 30px #8b5cf640;
        }

        .welcome {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 20px;
          margin: 50px 0 35px;
        }

        .dashboard h1 {
          font-size: clamp(30px,4vw,44px);
          font-weight: 700;
          margin: 10px 0;
          letter-spacing: -1px;
        }

        .dashboard h2 {
          font-size: 22px;
          font-weight: 600;
          margin: 0 0 15px;
        }

        .dashboard p {
          color: #a5a5bf;
          line-height: 1.7;
          margin: 8px 0;
        }

        .label {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #b99aff;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 1px;
        }

        .stats {
          display: grid;
          grid-template-columns: repeat(4,1fr);
          gap: 20px;
        }

        .stat-card {
          background: #141425;
          border: 1px solid #ffffff12;
          border-radius: 20px;
          padding: 25px;
          transition: 0.3s;
        }

        .stat-card:hover {
          border-color: #8b5cf680;
          transform: translateY(-4px);
        }

        .icon-box {
          width: 48px;
          height: 48px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 20px;
        }

        .stat-value {
          font-size: 36px;
          font-weight: bold;
          margin: 10px 0;
        }

        .stat-label {
          color: #aaaac2;
          font-size: 15px;
        }

        .content-grid {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 22px;
          margin-top: 25px;
        }

        .dashboard-panel {
          background: #141425;
          border: 1px solid #ffffff12;
          border-radius: 22px;
          padding: 28px;
          min-width: 0;
        }

        .chart {
          width: 100%;
          height: 280px;
          margin-top: 25px;
        }

        .empty {
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          min-height: 200px;
          color: #8989a6;
          flex-direction: column;
          gap: 15px;
        }

        .score-ring {
          width: 155px;
          height: 155px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 30px auto;
        }

        .score-inner {
          width: 135px;
          height: 135px;
          background: #141425;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 36px;
          font-weight: bold;
        }

        .insight {
          text-align: center;
        }

        .history-panel {
          margin-top: 25px;
        }

        .history-heading {
          display: flex;
          gap: 10px;
          align-items: center;
          margin-bottom: 20px;
        }

        .history-heading h2 {
          margin: 0;
        }

        .interview-item {
          background: #0d0d1c;
          padding: 20px;
          border-radius: 15px;
          margin-top: 14px;
          border: 1px solid #ffffff0d;
          overflow-wrap: anywhere;
        }

        .interview-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 15px;
        }

        .role-name {
          font-size: 18px;
          font-weight: 600;
        }

        .meta {
          font-size: 13px;
          color: #9999b3;
          margin-top: 8px;
        }

        .score-badge {
          padding: 9px 17px;
          background: #22c55e15;
          color: #4ade80;
          border: 1px solid #22c55e30;
          border-radius: 10px;
          font-size: 18px;
          font-weight: 600;
        }

        .dashboard details {
          margin-top: 15px;
        }

        .dashboard summary {
          cursor: pointer;
          color: #b69bff;
          font-size: 14px;
        }

        .feedback {
          color: #cecde5;
          line-height: 1.8;
          white-space: pre-wrap;
          margin-top: 16px;
          font-size: 15px;
        }

        .delete-button {
          background: transparent;
          border: none;
          cursor: pointer;
          color: #f87171;
          padding: 8px;
        }

        .actions {
          display: flex;
          gap: 15px;
          align-items: center;
        }

        .dashboard footer {
          text-align: center;
          margin-top: 45px;
          color: #85859e;
          font-size: 13px;
        }

        @media(max-width:900px) {
          .stats {
            grid-template-columns: repeat(2,1fr);
          }

          .content-grid {
            grid-template-columns: 1fr;
          }
        }

        @media(max-width:500px) {
          .stats {
            gap: 12px;
          }

          .stat-card {
            padding: 16px;
          }

          .stat-value {
            font-size: 27px;
          }

          .dashboard-panel {
            padding: 18px;
          }

          .navigation {
            gap: 15px;
          }
        }
      `}</style>

      <div className="container">
        <nav>
          <a href="/" className="brand">
            SkillMirror <span className="purple">AI</span>
          </a>

          <div className="navigation">
            <a href="/">Home</a>
            <span className="purple">Dashboard</span>
            <a href="/practice">Practice</a>
          </div>
        </nav>

        <section className="welcome">
          <div>
            <div className="label">
              <LayoutDashboard size={17} />
              YOUR DASHBOARD
            </div>

            <h1>Welcome back! 👋</h1>

            <p>
              Track your progress and prepare for your next
              opportunity.
            </p>
          </div>

          <a href="/practice" className="primary">
            New Interview
            <ArrowRight size={19} />
          </a>
        </section>

        <section className="stats">
          <div className="stat-card">
            <div
              className="icon-box"
              style={{
                background: "#8b5cf620",
                color: "#a78bfa",
              }}
            >
              <Brain size={25} />
            </div>

            <div className="stat-label">
              Total Interviews
            </div>

            <div className="stat-value">{total}</div>
          </div>

          <div className="stat-card">
            <div
              className="icon-box"
              style={{
                background: "#3b82f620",
                color: "#60a5fa",
              }}
            >
              <TrendingUp size={25} />
            </div>

            <div className="stat-label">Average Score</div>

            <div className="stat-value">{average}/10</div>
          </div>

          <div className="stat-card">
            <div
              className="icon-box"
              style={{
                background: "#eab30820",
                color: "#facc15",
              }}
            >
              <Trophy size={25} />
            </div>

            <div className="stat-label">Best Score</div>

            <div className="stat-value">{best}/10</div>
          </div>

          <div className="stat-card">
            <div
              className="icon-box"
              style={{
                background: "#22c55e20",
                color: "#4ade80",
              }}
            >
              <Clock size={25} />
            </div>

            <div className="stat-label">Practice Time</div>

            <div className="stat-value">
              {minutes}m {totalSeconds % 60}s
            </div>
          </div>
        </section>

        <div className="content-grid">
          <section className="dashboard-panel">
            <h2>Performance Overview</h2>

            <p>Your interview scores over time.</p>

            {ready && total > 0 ? (
              <div className="chart">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient
                        id="scoreGradient"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="5%"
                          stopColor="#8b5cf6"
                          stopOpacity={0.5}
                        />

                        <stop
                          offset="95%"
                          stopColor="#8b5cf6"
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>

                    <CartesianGrid
                      stroke="#ffffff10"
                      strokeDasharray="4 4"
                    />

                    <XAxis
                      dataKey="name"
                      stroke="#9999b3"
                    />

                    <YAxis
                      domain={[0, 10]}
                      stroke="#9999b3"
                    />

                    <Tooltip
                      contentStyle={{
                        background: "#19192d",
                        border: "1px solid #ffffff20",
                        borderRadius: 12,
                        color: "white",
                      }}
                    />

                    <Area
                      type="monotone"
                      dataKey="score"
                      stroke="#a78bfa"
                      strokeWidth={3}
                      fill="url(#scoreGradient)"
                      dot={{
                        r: 5,
                        fill: "#a78bfa",
                      }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="empty">
                <TrendingUp size={45} />

                <p>
                  Complete your first saved interview to see
                  your performance graph.
                </p>
              </div>
            )}
          </section>

          <section className="dashboard-panel">
            <h2>Average Performance</h2>

            <div
              className="score-ring"
              style={{
                background: `conic-gradient(
                  #8b5cf6 ${Number(average) * 10}%,
                  #28283d 0%
                )`,
              }}
            >
              <div className="score-inner">
                {Math.round(Number(average) * 10)}%
              </div>
            </div>

            <div className="insight">
              <Sparkles
                size={22}
                color="#a78bfa"
                style={{ margin: "auto" }}
              />

              <p>
                {total === 0
                  ? "Start your first interview."
                  : Number(average) >= 8
                  ? "Great progress! Try a higher difficulty."
                  : Number(average) >= 5
                  ? "Keep practicing and review your feedback."
                  : "Focus on fundamentals and practice regularly."}
              </p>
            </div>
          </section>
        </div>

        <section className="dashboard-panel history-panel">
          <div className="history-heading">
            <History size={23} color="#a78bfa" />
            <h2>Interview History</h2>
          </div>

          {total === 0 ? (
            <div className="empty">
              <Brain size={45} />

              <p>No saved interviews yet.</p>

              <a href="/practice" className="primary">
                Start First Interview
                <ArrowRight size={18} />
              </a>
            </div>
          ) : (
            interviews.map((item, index) => (
              <div className="interview-item" key={index}>
                <div className="interview-row">
                  <div>
                    <div className="role-name">
                      {item.role}
                    </div>

                    <div className="meta">
                      {item.level} · {item.date}
                    </div>
                  </div>

                  <div className="actions">
                    <div className="score-badge">
                      {item.score}/10
                    </div>

                    <button
                      className="delete-button"
                      aria-label="Delete interview"
                      onClick={() => deleteInterview(index)}
                    >
                      <Trash2 size={19} />
                    </button>
                  </div>
                </div>

                <details>
                  <summary>View AI Feedback</summary>

                  <div className="feedback">
                    {item.feedback.replace(/\\n/g, "\n")}
                  </div>
                </details>
              </div>
            ))
          )}
        </section>

        <footer>
          SkillMirror AI · Interview history is stored
          locally in this browser.
        </footer>
      </div>
    </main>
  );
}