"use client";

import { useState, useRef, useEffect } from "react";
import {
  Mic,
  MicOff,
  Brain,
  ArrowRight,
  Sparkles,
  Trophy,
  RotateCcw,
  Clock,
} from "lucide-react";

type Interview = {
  question: string;
  answer: string;
};

type Result = {
  score: number;
  feedback: string;
};

type Recognition = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: (event: {
    resultIndex: number;
    results: ArrayLike<{
      isFinal: boolean;
      0: { transcript: string };
    }>;
  }) => void;
  onerror: (event: { error: string }) => void;
  onend: () => void;
};

export default function Practice() {
  const [role, setRole] = useState("Frontend Developer");
  const [level, setLevel] = useState("Beginner");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [history, setHistory] = useState<Interview[]>([]);
  const [result, setResult] = useState<Result | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [listening, setListening] = useState(false);
  const [seconds, setSeconds] = useState(0);

  const recognitionRef = useRef<Recognition | null>(null);

  useEffect(() => {
    if (!question || result || loading) return;

    const timer = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [question, result, loading]);

  useEffect(() => {
    return () => {
      recognitionRef.current?.abort();
    };
  }, []);

  function formatTime(time: number) {
    const minutes = Math.floor(time / 60);
    const remaining = time % 60;

    return (
      String(minutes).padStart(2, "0") +
      ":" +
      String(remaining).padStart(2, "0")
    );
  }

  function startListening() {
    const speechWindow = window as Window & {
      SpeechRecognition?: new () => Recognition;
      webkitSpeechRecognition?: new () => Recognition;
    };

    const SpeechRecognition =
      speechWindow.SpeechRecognition ||
      speechWindow.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setError("Voice recognition unavailable. Try Google Chrome.");
      return;
    }

    if (recognitionRef.current) return;

    const recognition = new SpeechRecognition();

    recognition.lang = "en-IN";
    recognition.continuous = true;
    recognition.interimResults = false;

    recognition.onresult = (event) => {
      let transcript = "";

      for (
        let i = event.resultIndex;
        i < event.results.length;
        i++
      ) {
        if (event.results[i].isFinal) {
          transcript += event.results[i][0].transcript + " ";
        }
      }

      setAnswer((prev) =>
        (prev + " " + transcript).trim().slice(0, 2000)
      );
    };

    recognition.onerror = (event) => {
      if (event.error === "not-allowed") {
        setError("Please allow microphone access in Chrome.");
      } else if (event.error === "no-speech") {
        setError("No speech detected. Please try again.");
      } else if (event.error !== "aborted") {
        setError("Voice recognition error: " + event.error);
      }
    };

    recognition.onend = () => {
      setListening(false);
      recognitionRef.current = null;
    };

    recognitionRef.current = recognition;

    try {
      setError("");
      recognition.start();
      setListening(true);
    } catch {
      recognitionRef.current = null;
      setListening(false);
      setError("Unable to start microphone.");
    }
  }

  function stopListening() {
    recognitionRef.current?.stop();
  }

  async function nextQuestion() {
    if (loading || listening) return;

    setLoading(true);
    setError("");

    const updatedHistory = question
      ? [...history, { question, answer: answer.trim() }]
      : [];

    try {
      const response = await fetch("/api/interview", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          role,
          level,
          history: updatedHistory,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      if (updatedHistory.length === 3) {
        setResult(data);
        try {
  const saved = localStorage.getItem("skillmirror_history");

  const oldHistory = saved ? JSON.parse(saved) : [];

  const newInterview = {
    role: role,
    level: level,
    score: data.score,
    feedback: data.feedback,
    duration: seconds,
    date: new Date().toLocaleString("en-IN"),
  };

  localStorage.setItem(
    "skillmirror_history",
    JSON.stringify([
      newInterview,
      ...(Array.isArray(oldHistory) ? oldHistory : []),
    ])
  );
} catch {
  console.error("Unable to save interview history");
}
      } else {
        setQuestion(data.question);
        if ("speechSynthesis" in window) {
  window.speechSynthesis.cancel();

  const speech = new SpeechSynthesisUtterance(
    data.question
  );

  speech.lang = "en-IN";
  speech.rate = 0.9;
  speech.pitch = 1;
  speech.volume = 1;

  window.speechSynthesis.speak(speech);
}
      }

      setHistory(updatedHistory);
      setAnswer("");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Connection failed"
      );
    } finally {
      setLoading(false);
    }
  }

  function restart() {
    recognitionRef.current?.abort();
    setListening(false);
    setQuestion("");
    setAnswer("");
    setHistory([]);
    setResult(null);
    setError("");
    setSeconds(0);
  }

  return (
    <main className="practice">
      <style>{`
        body {
          margin: 0;
          background: #080812;
        }

        .practice {
          min-height: 100vh;
          padding: 32px 6%;
          color: white;
          font-family: Arial, sans-serif;
          background:
            radial-gradient(
              ellipse at top,
              #251449,
              #080812 75%
            );
        }

        .practice * {
          box-sizing: border-box;
        }

        .practice nav {
          display: flex;
          justify-content: space-between;
          align-items: center;
          max-width: 1150px;
          margin: auto;
        }

        .brand {
          font-size: 26px;
          font-weight: bold;
        }

        .accent {
          color: #a78bfa;
        }

        .practice a {
          color: #c4b5fd;
          text-decoration: none;
        }

        .panel {
          max-width: 760px;
          margin: 65px auto;
          padding: 38px;
          background: #141426;
          border: 1px solid #ffffff20;
          border-radius: 26px;
          box-shadow: 0 25px 80px #0005;
          overflow-wrap: anywhere;
        }

        .practice h1 {
          font-size: 34px;
          font-weight: 700;
          line-height: 1.25;
          margin: 18px 0;
        }

        .practice h2 {
          font-size: 23px;
          font-weight: 600;
          line-height: 1.5;
          margin: 22px 0;
        }

        .practice p {
          color: #aaaac2;
          line-height: 1.7;
          margin: 14px 0;
        }

        .practice label {
          display: block;
          margin: 20px 0 10px;
          font-weight: 600;
        }

        .practice input,
        .practice select,
        .practice textarea {
          background: #090916;
          color: white;
          border: 1px solid #ffffff25;
          padding: 16px;
          width: 100%;
          font-size: 16px;
          border-radius: 14px;
        }

        .practice textarea {
          min-height: 190px;
          resize: vertical;
          line-height: 1.6;
        }

        .practice input:focus,
        .practice textarea:focus,
        .practice select:focus {
          outline: 1px solid #a78bfa;
        }

        .practice button {
          padding: 17px 22px;
          background: linear-gradient(120deg,#8b5cf6,#4f46e5);
          color: white;
          border: none;
          border-radius: 13px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: 0.25s;
          width: 100%;
          margin-top: 20px;
        }

        .practice button:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 28px #8b5cf640;
        }

        .practice button:disabled {
          opacity: 0.45;
          cursor: not-allowed;
          transform: none;
        }

        .tag {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #c4b5fd;
          font-size: 14px;
        }

        .ai-icon {
          color: #a78bfa;
          margin-bottom: 14px;
        }

        .progress {
          width: 100%;
          height: 7px;
          background: #ffffff12;
          border-radius: 20px;
          overflow: hidden;
          margin: 20px 0;
        }

        .progress-fill {
          height: 100%;
          border-radius: 20px;
          background: linear-gradient(90deg,#8b5cf6,#38bdf8);
          transition: width 0.4s;
        }

        .voice-controls {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 15px;
          margin: 20px 0;
        }

        .practice .mic-button {
          width: auto;
          margin: 0;
          padding: 14px 24px;
        }

        .practice .recording {
          background: linear-gradient(135deg,#ef4444,#be123c);
        }

        .timer {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #c4b5fd;
          background: #8b5cf615;
          padding: 12px 18px;
          border-radius: 12px;
          font-size: 18px;
          font-weight: bold;
          font-variant-numeric: tabular-nums;
        }

        .listening {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #4ade80;
          margin: 15px 0;
          font-size: 15px;
        }

        .dot {
          width: 10px;
          height: 10px;
          background: #ef4444;
          border-radius: 50%;
          animation: blink 1s infinite;
        }

        @keyframes blink {
          50% {
            opacity: 0.3;
          }
        }

        .wave {
          display: flex;
          align-items: center;
          gap: 4px;
          height: 32px;
        }

        .wave span {
          display: block;
          width: 4px;
          height: 20px;
          background: #a78bfa;
          border-radius: 5px;
          animation: waveMove 0.8s infinite alternate;
        }

        @keyframes waveMove {
          from {
            transform: scaleY(0.3);
          }

          to {
            transform: scaleY(1.4);
          }
        }

        .score-circle {
          width: 155px;
          height: 155px;
          border-radius: 50%;
          border: 7px solid #8b5cf6;
          display: flex;
          justify-content: center;
          align-items: center;
          margin: 25px auto;
          font-size: 43px;
          font-weight: bold;
          color: #c4b5fd;
          background: #8b5cf612;
          box-shadow: 0 0 40px #8b5cf625;
        }

        .feedback {
          background: #ffffff06;
          border: 1px solid #ffffff15;
          padding: 22px;
          border-radius: 16px;
          white-space: pre-wrap;
          line-height: 1.8;
          color: #dedeee;
        }

        .error {
          background: #ef444415;
          color: #fca5a5;
          border: 1px solid #ef444430;
          border-radius: 12px;
          padding: 15px;
          margin-top: 20px;
        }

        .practice details {
          margin-top: 15px;
          padding: 18px;
          background: #ffffff06;
          border: 1px solid #ffffff12;
          border-radius: 14px;
        }

        .practice summary {
          cursor: pointer;
          line-height: 1.5;
        }

        .stats {
          display: flex;
          justify-content: center;
          gap: 16px;
          flex-wrap: wrap;
          margin-bottom: 25px;
        }

        .stat {
          background: #ffffff07;
          padding: 15px 24px;
          border-radius: 14px;
          color: #c4b5fd;
        }

        @media(max-width:600px) {
          .panel {
            padding: 22px;
            margin: 35px auto;
          }

          .practice h1 {
            font-size: 27px;
          }

          .practice h2 {
            font-size: 20px;
          }

          .brand {
            font-size: 22px;
          }
        }
      `}</style>

      <nav>
        <div className="brand">
          SkillMirror <span className="accent">AI</span>
        </div>

        <a href="/">← Home</a>
      </nav>

      <div className="panel">
        {result ? (
          <>
            <div style={{ textAlign: "center" }}>
              <Trophy
                size={55}
                color="#fbbf24"
                style={{ margin: "auto" }}
              />

              <h1>Interview Completed!</h1>

              <p>
                {role} · {level}
              </p>

              <div className="score-circle">
                {result.score}/10
              </div>
            </div>

            <div className="stats">
              <div className="stat">
                Questions: {history.length}/3
              </div>

              <div className="stat">
                Time: {formatTime(seconds)}
              </div>
            </div>

            <h2>AI Performance Feedback</h2>

            <div className="feedback">
              {result.feedback.replace(/\\n/g, "\n")}
            </div>

            <h2>Your Answers</h2>

            {history.map((item, index) => (
              <details key={index}>
                <summary>
                  {index + 1}. {item.question}
                </summary>

                <p>{item.answer}</p>
              </details>
            ))}

            <p style={{ fontSize: 13 }}>
              This score is an AI-generated practice estimate.
            </p>

            <button onClick={restart}>
              <RotateCcw size={19} />
              <button
  type="button"
  style={{
    marginBottom: "15px",
    background: "linear-gradient(135deg, #059669, #10b981)",
    color: "white",
    width: "100%",
    padding: "15px",
    borderRadius: "12px",
    cursor: "pointer",
    fontWeight: "bold",
    border: "none",
  }}
  onClick={() => {
    const report = window.open("", "_blank");

    if (!report) {
      alert("Please allow pop-ups to download your report.");
      return;
    }

    const doc = report.document;

    doc.title = "SkillMirror AI - Interview Report";

    const style = doc.createElement("style");
    style.textContent = `
      body {
        font-family: Arial, sans-serif;
        padding: 30px;
        color: #1e293b;
        line-height: 1.7;
      }
      h1 { color: #6d28d9; }
      h2 { color: #4f46e5; }
      h3 { break-after: avoid; }
      p {
        white-space: pre-wrap;
        overflow-wrap: anywhere;
      }
      @page { margin: 15mm; }
    `;
    doc.head.appendChild(style);

    function addText(tag: string, text: string) {
      const element = doc.createElement(tag);
      element.textContent = text;
      doc.body.appendChild(element);
    }

    addText("h1", "SkillMirror AI");
    addText("h2", "Interview Performance Report");
    addText("p", "Job Role: " + role);
    addText("p", "Difficulty: " + level);
    addText("p", "Score: " + result.score + "/10");
    addText("p", "Duration: " + formatTime(seconds));
    addText("p", "Date: " + new Date().toLocaleDateString());

    addText("h2", "AI Performance Feedback");

    addText(
      "p",
      result.feedback.replace(/\\n/g, "\n")
    );

    addText("h2", "Questions and Answers");

    history.forEach((item, index) => {
      addText(
        "h3",
        "Question " + (index + 1) + ": " + item.question
      );

      addText("p", "Answer: " + item.answer);
    });

    addText(
      "p",
      "This score is an AI-generated practice estimate."
    );

    report.focus();
    report.print();
  }}
>
  📥 Download PDF Report
</button>
              Practice Again
            </button>
          </>
        ) : !question ? (
          <>
            <Brain size={52} className="ai-icon" />

            <div className="tag">
              <Sparkles size={17} />
              Powered by Gemini AI
            </div>

            <h1>Set Up Your Interview</h1>

            <p>
              Practice with AI-generated questions using
              your voice or keyboard.
            </p>

            <label htmlFor="role">Job Role</label>

            <input
              id="role"
              value={role}
              disabled={loading}
              maxLength={80}
              onChange={(e) => setRole(e.target.value)}
              placeholder="Enter job role"
            />

            <label htmlFor="level">
              Difficulty Level
            </label>

            <select
              id="level"
              value={level}
              disabled={loading}
              onChange={(e) => setLevel(e.target.value)}
            >
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
            </select>

            <p>
              3 AI questions · Voice input · AI feedback
            </p>

            <p style={{ fontSize: 13 }}>
              Answers are sent to Google Gemini.
              Voice recognition may use an external
              browser speech service. Avoid confidential
              information.
            </p>

            <button
              onClick={nextQuestion}
              disabled={loading || !role.trim()}
            >
              {loading
                ? "Generating Interview..."
                : "Start AI Interview"}

              <ArrowRight size={20} />
            </button>
          </>
        ) : (
          <>
            <div className="tag">
              <Sparkles size={17} />
              AI Interview in Progress
            </div>

            <p>
              {role} · {level}
            </p>

            <div className="progress">
              <div
                className="progress-fill"
                style={{
                  width: `${((history.length + 1) / 3) * 100}%`,
                }}
              />
            </div>

            <p>
              Question {history.length + 1} of 3
            </p>

            <h2>{question}</h2>

            <div className="voice-controls">
              <button
                className={
                  listening
                    ? "mic-button recording"
                    : "mic-button"
                }
                onClick={
                  listening
                    ? stopListening
                    : startListening
                }
                disabled={loading}
              >
                {listening ? (
                  <>
                    <MicOff size={20} />
                    Stop Recording
                  </>
                ) : (
                  <>
                    <Mic size={20} />
                    Speak Answer
                  </>
                )}
              </button>
              <button
  type="button"
  className="mic-button"
  disabled={loading || listening}
  onClick={() => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();

      const speech = new SpeechSynthesisUtterance(
        question
      );

      speech.lang = "en-IN";
      speech.rate = 0.9;
      speech.pitch = 1;
      speech.volume = 1;

      window.speechSynthesis.speak(speech);
    }
  }}
>
  🔊 Repeat Question
</button>
              <div className="timer">
                <Clock size={19} />
                {formatTime(seconds)}
              </div>
            </div>

            {listening && (
              <div className="listening" role="status">
                <div className="dot" />

                Listening...

                <div className="wave">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <span
                      key={i}
                      style={{
                        animationDelay: `${i * 0.1}s`,
                      }}
                    />
                  ))}
                </div>
              </div>
            )}

            <textarea
              placeholder="Speak or type your answer here..."
              value={answer}
              disabled={loading}
              maxLength={2000}
              onChange={(e) => setAnswer(e.target.value)}
            />

            <p style={{ fontSize: 14 }}>
              {answer.length}/2000 characters
            </p>

            <button
              onClick={nextQuestion}
              disabled={
                loading || listening || !answer.trim()
              }
            >
              {loading
                ? "AI is thinking..."
                : history.length === 2
                ? "Generate My Report"
                : "Next Question"}

              <ArrowRight size={20} />
            </button>
          </>
        )}

        {error && (
          <div className="error" role="alert">
            {error}
          </div>
        )}
      </div>
    </main>
  );
}