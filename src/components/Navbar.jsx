import { useState, useEffect } from "react";
import "./Navbar.css";

const correctAnswers = {
  1: "Forest", 2: "lived", 3: "Enchanted", 4: "went", 5: "friends", 6: "place",
  7: "I", 8: "E", 9: "C", 10: "G", 11: "A", 12: "H", 13: "F", 14: "B",
  15: "H", 16: "E", 17: "D", 18: "C", 19: "B", 20: "A",
  21: "C", 22: "B", 23: "A", 24: "B", 25: "C", 26: "C", 27: "B", 28: "A", 29: "C",
  30: "congestion", 31: "flow", 32: "equity", 33: "funding", 34: "B", 35: "C"
};

const TEST_TIME = 60 * 60;

function Navbar() {
  const [answers, setAnswers] = useState({});
  const [activePart, setActivePart] = useState("part1");
  const [timeLeft, setTimeLeft] = useState(TEST_TIME);
  const [checkedAnswers, setCheckedAnswers] = useState({});

  // Timer to'g'rilangan
  useEffect(() => {
    if (activePart === "results") return;

    if (timeLeft <= 0) {
      alert("⏰ Vaqt tugadi! Test avtomatik yakunlandi.");
      setActivePart("results");
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000); // 1000ms = 1 sekund

    return () => clearInterval(timer);
  }, [timeLeft, activePart]);

  // Javoblarni real vaqtda tekshirish
  useEffect(() => {
    const newChecked = {};
    Object.keys(answers).forEach(key => {
      const userAnswer = answers[key]?.toString().trim().toLowerCase();
      const correctAnswer = correctAnswers[key]?.toString().toLowerCase();
      newChecked[key] = userAnswer === correctAnswer;
    });
    setCheckedAnswers(newChecked);
  }, [answers]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  const handleChange = (q, value) => {
    setAnswers(prev => ({ ...prev, [q]: value }));
  };

  const calculateResults = () => {
    let correct = 0;
    let total = 0;
    const details = [];

    for (const [qNum, correctAnswer] of Object.entries(correctAnswers)) {
      total++;
      const userAnswer = answers[qNum]?.toString().trim() || "";
      const isCorrect = userAnswer.toLowerCase() === correctAnswer.toString().toLowerCase();

      if (isCorrect) correct++;

      details.push({
        question: qNum,
        userAnswer: userAnswer || "(javob yo'q)",
        correctAnswer,
        isCorrect
      });
    }

    const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;

    return { correct, total, percentage, details };
  };

  // Input komponenti - real vaqtda tekshirish bilan
  const InputField = ({ qNum, className = "" }) => (
    <div className="input-container">
      <input
        type="text"
        value={answers[qNum] || ""}
        onChange={(e) => handleChange(qNum, e.target.value)}
        className={`${className} ${checkedAnswers[qNum] === true ? 'correct' : checkedAnswers[qNum] === false ? 'incorrect' : ''}`}
      />
      {checkedAnswers[qNum] !== undefined && (
        <span className={`status-icon ${checkedAnswers[qNum] ? 'correct' : 'incorrect'}`}>
          {checkedAnswers[qNum] ? '✓' : '✗'}
        </span>
      )}
    </div>
  );

  // Radio button komponenti
  const RadioGroup = ({ qNum, options, labels }) => (
    <div className="radio-group">
      {options.map((opt, idx) => (
        <label key={idx} className={`radio-label ${answers[qNum] === opt ? 'selected' : ''}`}>
          <input
            type="radio"
            name={`q${qNum}`}
            value={opt}
            checked={answers[qNum] === opt}
            onChange={() => handleChange(qNum, opt)}
          />
          <span className="radio-text">{labels[idx]}) {options[idx]}</span>
        </label>
      ))}
    </div>
  );

  // Part 1 - To'g'rilangan
  const Part1 = () => (
    <div className="part-container">
      <h2>Questions 1–6: Fill in each gap with ONE word.</h2>
      <div className="text-content">
        <h3>Enchanted forest</h3>
        <p>
          Once upon a time, in a magical land far away, there was an <br />
          Enchanted Forest. The (1) <InputField qNum={1} /> was filled with tall trees...
          He (2) <InputField qNum={2} /> in a cozy tree hollow...
          the (3) <InputField qNum={3} /> Forest. Lily had golden hair...
          As Lily (4) <InputField qNum={4} /> deeper into the forest...
          became fast (5) <InputField qNum={5} /> and went on many adventures...
          was a (6) <InputField qNum={6} /> where dreams came true...
        </p>
      </div>
    </div>
  );

  // Part 5 - To'g'rilangan (sizning asosiy e'tiboringiz)
  const Part5 = () => {
    const handleCheck = () => {
      const results = calculateResults();
      alert(`Natijangiz: ${results.correct}/${results.total} (${results.percentage}%)`);
      setActivePart("results");
    };

    return (
      <div className="part5-container">
        <div className="content-wrapper">
          <div className="content-left">
            <h3>For questions 30–35 read the text below.</h3>
            <h4><strong>Micro-Mobility in Urban Transport</strong></h4>
            <p>In contemporary urban planning, the concept of micro-mobility...</p>
          </div>

          <div className="content-right">
            <h4>Questions 30–33</h4>
            <p><strong>Write NO MORE THAN ONE WORD for each answer.</strong></p>
            
            <p className="question">
              30. Micro-mobility can help to reduce {" "}
              <InputField qNum={30} /> at roads and pollution in the city.
            </p>

            <p className="question">
              31. Smart mobility operate the {" "}
              <InputField qNum={31} /> of traffic according to database analysis.
            </p>

            <p className="question">
              32. Urban mobility initiatives guarantee {" "}
              <InputField qNum={32} /> for disadvantaged people.
            </p>

            <p className="question">
              33. Urban mobility transportation has a lack of {" "}
              <InputField qNum={33} />.
            </p>

            <h4>Questions 34–35</h4>
            
            <div className="question">
              <p>34. According to the passage, in what way does micro-mobility strengthen the efficiency of public transport?</p>
              <RadioGroup 
                qNum={34}
                options={["A", "B", "C", "D"]}
                labels={[
                  "By replacing the need for large-scale transport infrastructure",
                  "By connecting commuters to main transport routes through first- and last-mile coverage",
                  "By eliminating the necessity for funding in urban development",
                  "By reducing demographic growth in city centers"
                ]}
              />
            </div>

            <div className="question">
              <p>35. What does the writer suggest is essential for cities to thrive in the future?</p>
              <RadioGroup 
                qNum={35}
                options={["A", "B", "C", "D"]}
                labels={[
                  "Preserving traditional transport methods without alteration",
                  "Expanding budgets without focusing on equity or sustainability",
                  "Adapting transportation systems flexibly to meet changing demographic and environmental demands",
                  "Reducing technological innovation to stabilize existing networks"
                ]}
              />
            </div>

            <button onClick={handleCheck} className="check-btn">
              Check Answers
            </button>
          </div>
        </div>
      </div>
    );
  };

  // ... (qolgan Part 2, 3, 4 komponentlari shu tartibda)

  const renderContent = () => {
    switch (activePart) {
      case "part1": return <Part1 />;
      case "part2": return <Part2 />;
      case "part3": return <Part3 />;
      case "part4": return <Part4 />;
      case "part5": return <Part5 />;
      case "results": return <Results />;
      default: return <Part1 />;
    }
  };

  return (
    <>
      <nav className="navbar">
        <div className="parts-nav">
          {["part1", "part2", "part3", "part4", "part5", "results"].map((part) => (
            <button
              key={part}
              className={activePart === part ? "active" : ""}
              onClick={() => setActivePart(part)}
            >
              {part === "results" ? "Natijalar" : `Part ${part.slice(-1)}`}
            </button>
          ))}
        </div>
        <div className={`timer ${timeLeft <= 300 ? "danger" : ""}`}>
          ⏱ {formatTime(timeLeft)}
        </div>
      </nav>

      {renderContent()}
    </>
  );
}

export default Navbar;