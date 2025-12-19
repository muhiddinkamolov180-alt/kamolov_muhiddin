// src/components/Navbar.jsx
import { useState, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import "../style/Navbar.css";

// To'g'ri javoblar
const correctAnswers = {
  1: "Forest", 2: "lived", 3: "Enchanted", 4: "went", 5: "friends", 6: "place",
  7: "I", 8: "E", 9: "C", 10: "G", 11: "A", 12: "H", 13: "F", 14: "B",
  15: "H", 16: "E", 17: "D", 18: "C", 19: "B", 20: "A",
  21: "C", 22: "B", 23: "A", 24: "B", 25: "C", 26: "C", 27: "B", 28: "A", 29: "C",
  30: "congestion", 31: "flow", 32: "equity", 33: "funding", 34: "B", 35: "C"
};

const TEST_TIME = 60 * 60; // 60 minut (3600 sekund)

function Navbar() {
  const location = useLocation();
  const [answers, setAnswers] = useState({});
  const [activePart, setActivePart] = useState("part1");
  const [timeLeft, setTimeLeft] = useState(TEST_TIME);

  useEffect(() => {
    if (activePart === "results") return;

    if (timeLeft <= 0) {
      alert("⏰ Vaqt tugadi! Test avtomatik yakunlandi.");
      setActivePart("results");
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, activePart]);


  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };


  // Javoblarni saqlash
  const handleChange = (q, value) => {
    setAnswers(prev => ({ ...prev, [q]: value }));
  };

  // Natijalarni hisoblash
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

  // Part 1
  const Part1 = () => (
    <div className="div">
      <h2>Questions 1–6: Fill in each gap with ONE word.</h2>
      <div className="topik">
        <h3>Enchanted forest</h3>
        <p>
          Once upon a time, in a magical land far away, there was an <br /> Enchanted Forest. The (1) <input type="text" value={answers[1] || ""} onChange={(e) => handleChange(1, e.target.value)} />was filled with tall trees, colorful flowers, and sparkling streams. It was a place where fairies, unicorns, and talking animals lived together in harmony. In the heart of the Enchanted Forest, there was a wise old owl named Oliver. Oliver had big round eyes and feathers as soft as velvet He (2) <input type="text" value={answers[2] || ""} onChange={(e) => handleChange(2, e.target.value)} />  in a cozy tree hollow and was known for his wisdom and knowledge.
          <br />  One sunny day, a curious little girl named Lily ventured into the(3) <input type="text" value={answers[3] || ""} onChange={(e) => handleChange(3, e.target.value)} />  Forest. Lily had golden hair, rosy cheeks, and a heart full of adventure. She wanted to explore the magical wonders of the forest and meet its extraordinary inhabitants.
          <br />     As Lily (4) <input type="text" value={answers[4] || ""} onChange={(e) => handleChange(4, e.target.value)} /> deeper into the forest, she came across a mischievous fairy named Sparkle. Sparkle had shimmering wings, a mischievous smile, and a sprinkle of magic dust. She loved playing pranks on her friends but had a heart full of kindness.
          <br />      Lily and Sparkle became fast (5) <input type="text" value={answers[5] || ""} onChange={(e) => handleChange(5, e.target.value)} /> and went on many adventures together. They discovered hidden treasure, helped animals in need, and even had a tea party with the unicorns. The Enchanted Forest was a (6) <input type="text" value={answers[6] || ""} onChange={(e) => handleChange(6, e.target.value)} />  where dreams came true and friendships were forever.
        </p>
      </div>
    </div>
  );

  // Part 2
  const Part2 = () => (
    <div className="part2-container">
      <div className="content-wrapper">

        <div className="content-left">
          <h3>
            Read the texts 1–8 and the statements A–J. Decide which text matches
            the situation described in the statements. Each statement can be used
            only ONCE. There are TWO extra statements which you do not need to use.
          </h3>

          <p><strong>Statements:</strong></p>

          <p>
            A. You have a passion for digital creativity and enjoy working on visual projects.<br />
            B. This group is for those who wish to practice a new language with other learners.<br />
            C. This club is perfect if you enjoy reading mystery books and want to create your own.<br />
            D. This club focuses on helping stray animals find homes in your area.<br />
            E. You want to improve your physical health while making friends.<br />
            F. You would like to volunteer your time to help elderly residents in your community.<br />
            G. You are interested in activities that protect nature and promote environmental health.<br />
            H. This club offers classes for people who want to learn different types of dances.<br />
            I. This group is for those who love discussing novels and sharing their reading experiences.<br />
            J. You are keen on organizing outdoor sports competitions for children.
          </p>
        </div>

        <div className="content-right">
          <p>
            1. <strong>Story Lovers Club</strong><br />
            If you're a fan of books and enjoy discussing your favorite stories, the Story Lovers Club is perfect for you.
            Whether you like mysteries, romances, or fantasy, you’ll find like-minded readers to share your thoughts and recommendations.<br />
            <input type="text" value={answers[7] || ""} onChange={(e) => handleChange(7, e.target.value)} /><br /><br />

            2. <strong>Fit & Fun Group</strong><br />
            Looking to stay active while making new friends? The Fit & Fun Group organizes regular fitness events,
            including jogging in the park, yoga classes, and weekend hiking trips. It’s a great way to stay healthy
            while enjoying the company of others.<br />
            <input type="text" value={answers[8] || ""} onChange={(e) => handleChange(8, e.target.value)} /><br /><br />

            3. <strong>Mystery Novel Collective</strong><br />
            For those who love a good mystery, the Mystery Novel Collective is the club to join.
            Here, you'll discuss the latest mystery novels, solve book-based riddles,
            and even get a chance to write your own short mysteries.<br />
            <input type="text" value={answers[9] || ""} onChange={(e) => handleChange(9, e.target.value)} /><br /><br />

            4. <strong>Green Action Group</strong><br />
            Want to make your neighborhood a cleaner and greener place?
            The Green Action Group is committed to environmental projects like community gardening,
            park clean-ups, and recycling drives. Join if you care about the environment!<br />
            <input type="text" value={answers[10] || ""} onChange={(e) => handleChange(10, e.target.value)} /><br /><br />

            5. <strong>Creating Spark – Digital Art Group</strong><br />
            If you’re into digital art and design, Creating Spark offers a space to explore your creativity.
            From graphic design to digital painting, you’ll meet other digital art enthusiasts
            and work on collaborative projects.<br />
            <input type="text" value={answers[11] || ""} onChange={(e) => handleChange(11, e.target.value)} /><br /><br />

            6. <strong>Dance Lovers Club</strong><br />
            Do you love dancing and want to join a local club?
            The Dance Lovers Club hosts weekly dance classes in various styles,
            including salsa, ballroom, and hip-hop. It’s a fun way to get moving and socialize.<br />
            <input type="text" value={answers[12] || ""} onChange={(e) => handleChange(12, e.target.value)} /><br /><br />

            7. <strong>Helping Hands</strong><br />
            If you have a heart for helping others, Helping Hands might be for you.
            This group focuses on assisting elderly people in the community with everyday tasks,
            like grocery shopping and household chores. Your support can make a big difference.<br />
            <input type="text" value={answers[13] || ""} onChange={(e) => handleChange(13, e.target.value)} /><br /><br />

            8. <strong>Language Learners Group</strong><br />
            Want to learn a new language for your future travels?
            The Language Learners Group is the ideal choice.
            Practice speaking a new language with other learners, and prepare for your next trip abroad!<br />
            <input type="text" value={answers[14] || ""} onChange={(e) => handleChange(14, e.target.value)} />
          </p>
        </div>

      </div>
    </div>
  );


  // Part 3
  const Part3 = () => (
    <div className="part3-container">
      <div className="content-wrapper">

        <div className="content-left">
          <h3>
            Read the text and choose the correct heading for each paragraph from the list of headings below.
            There are more headings than paragraphs, so you will not use all of them.
            You cannot use any heading more than once.
          </h3>

          <div className="headings-box">
            <p><strong>Headings:</strong></p>
            <ul>
              <li>A. Expenses</li>
              <li>B. Ways of behavior</li>
              <li>C. Nightlife</li>
              <li>D. Favorite food</li>
              <li>E. Place to stay in</li>
              <li>F. Eating out</li>
              <li>G. National languages</li>
              <li>H. Great outdoors</li>
            </ul>

            <div className="answers">
              <p>
                Paragraph 15
                <input
                  type="text"
                  value={answers[15] || ""}
                  onChange={(e) => handleChange(15, e.target.value)}
                />
              </p>
              <p>
                Paragraph 16
                <input
                  type="text"
                  value={answers[16] || ""}
                  onChange={(e) => handleChange(16, e.target.value)}
                />
              </p>
              <p>
                Paragraph 17
                <input
                  type="text"
                  value={answers[17] || ""}
                  onChange={(e) => handleChange(17, e.target.value)}
                />
              </p>
              <p>
                Paragraph 18
                <input
                  type="text"
                  value={answers[18] || ""}
                  onChange={(e) => handleChange(18, e.target.value)}
                />
              </p>
              <p>
                Paragraph 19
                <input
                  type="text"
                  value={answers[19] || ""}
                  onChange={(e) => handleChange(19, e.target.value)}
                />
              </p>
              <p>
                Paragraph 20
                <input
                  type="text"
                  value={answers[20] || ""}
                  onChange={(e) => handleChange(20, e.target.value)}
                />
              </p>
            </div>
          </div>
        </div>

        <div className="content-right">
          <h4>Texts</h4>

          <p>
            <strong>15.</strong> Norway is first of all a land for those who love nature.
            The breathtaking fjords in the southwest of the country and Europe's largest glacier
            are Norway's most attractive places, but there are many other reasons to visit this
            country in the north of Europe. There are wonderful opportunities to enjoy skiing,
            fishing and rock-climbing. Others can take pleasure in the charm of the Norwegian
            countryside, with its countless valleys, high mountain lakes and unbelievable views.
          </p>

          <p>
            <strong>16.</strong> Many tourists coming to Norway in the summer prefer to stay
            in a cottage used by northern Norwegian fishermen during the winter cod fishing season.
            Equipped with all the necessary facilities, these cottages are leased to holidaymakers,
            providing an attractive form of accommodation. They will often be actually over the water.
            Catching your own fish and cooking it on the fire will add a few pleasant moments to your holiday.
          </p>

          <p>
            <strong>17.</strong> Norway has a long history of fishing, although much of the high-quality
            shellfish and other species caught off the coast are exported. However, fish remains a
            common dish, along with meat, potatoes and other root vegetables, although tastes have
            changed in recent years to involve a wider international choice, including pizzas and burgers.
            The most popular traditional hot snack is a form of sausage, sold at numerous outlets.
          </p>

          <p>
            <strong>18.</strong> Traditionally entertainment in the country is largely home-based,
            but this has been changing in recent years. Most Norwegians tend to go out only on Fridays
            and Saturdays, the rest of the week being fairly quiet. This is in no small part due to
            the high prices of food and drink, and the fact that the working day starts early.
            And at weekends, it is normal for Norwegians to enjoy drinks at home before leaving it as late as 11 p.m.
          </p>

          <p>
            <strong>19.</strong> Norwegians are generally sincere and polite, though communication
            doesn't often come easy. It is usually up to you to break the ice and establish contact.
            They can be very direct and rarely say “please”, which may seem rude, but it's due to the
            fact that the Norwegian language rarely uses the word. On the other hand, they say
            “thank you” for almost everything. They also tend to address people by their first name
            even on many formal occasions.
          </p>

          <p>
            <strong>20.</strong> Norway is an expensive country. As labor is costly here, anything
            that can be seen as a “service” will generally be more expensive than you expect.
            Transport costs can also be a killer, because the country is large and distances are long.
            But there is one good point: Norway has a high quality of tap water. So buying bottled
            drinking water is usually unnecessary and this will save your budget.
          </p>
        </div>

      </div>
    </div>
  );

  // Part 4
  const Part4 = () => (
    <div className="part4-container">
      <div className="content-wrapper">

        {/* LEFT SIDE – READING TEXT */}
        <div className="content-left">
          <h3>Read the text for questions 21–29</h3>
          <h4><strong>Covid-19 in UK</strong></h4>

          <p>
            A group of UK university students are demanding partial refunds of their
            university fees, due to the coronavirus restrictions which have severely
            limited their university experience. This comes at a time when over 2,600
            students and staff in 50 universities have confirmed cases of Covid-19.
            Thousands of students have been told to self-isolate, while face-to-face
            lessons have been replaced by online lectures.
          </p>

          <p>
            The group has been asking for a 15% cash refund for all students who have
            been told lies and forced to comply with strict rules by their universities.
            The fifteen percent corresponds to the amount by which online learning was
            found to be less effective than in-person teaching, according to one
            international study.
          </p>

          <p>
            At the beginning of the term, students were encouraged to attend campus.
            They were promised a safe university experience involving a blend of online
            and face-to-face teaching. Instead, many have been forced to stay inside
            halls of residence, socializing only with the students with whom they share
            kitchen and bathroom facilities.
          </p>

          <p>
            Many of them feel they have been abandoned and mistreated. At Manchester
            Metropolitan University, where 1,700 students in two accommodation blocks
            were told to self-isolate after more than 120 tested positive, there are
            reports of security guards stopping students from leaving their halls, even
            when they were no longer required to self-isolate.
          </p>

          <p>
            Meanwhile, students at Leeds University were left without cleaning supplies
            or information about how to buy food or take out rubbish. They were also
            prevented from using laundry services and instead were told to buy more
            clothes or wash their clothes in the sink.
          </p>

          <p>
            Many students question why they were encouraged to return to university at
            all, given the availability of online learning. Outbreaks at universities
            were, they say, inevitable, and students shouldn’t have been encouraged to
            attend in person.
          </p>

          <p>
            University staff, meanwhile, have their own concerns. Staff at Northumbria
            University, for example, want more Covid-19 tests and more online teaching
            to allow for thorough cleaning and protect the health of themselves and
            their families.
          </p>

          <p>
            Covid-19 can spread very easily in student accommodation. It’s also very
            hard to monitor and enforce students’ activities there, unlike in the bars
            and restaurants that they are forbidden to visit.
          </p>

          <p>
            Despite hefty fines for breaking government rules, some students are
            organizing parties for 20–25 people. Other students, however, keep to the
            rules. They use their isolation to bond with housemates or entertain
            themselves online, though many are feeling mental and emotional strain.
          </p>

          <p>
            Will they get a refund? There are calls for students to get money back if
            the quality of their learning is severely impacted. However, students
            receiving adequate online learning and access to appropriate facilities
            are ineligible. It seems that students will have to accept their
            unfortunate university experience as another impact of the Covid-19
            outbreak.
          </p>
        </div>

        {/* RIGHT SIDE – QUESTIONS */}
        <div className="content-right">

          {/* Questions 21–24 (MCQ) */}
          {[
            [21, "Some students in universities …", [
              "were not well informed with sanitary rules",
              "were well equipped",
              "were forced to study online",
              "were not given financial assistance"
            ]],
            [22, "Most of the university students were prevented to pay a visit …", [
              "university campus",
              "entertainment places",
              "to their dormitory",
              "their own homeland"
            ]],
            [23, "Students at Leeds University …", [
              "were deprived of essential cleaning supplies, as well as pertinent information regarding the procurement of food and the proper disposal of rubbish",
              "were self-isolated more than for a month with whole university staff",
              "organized party for 30 people and fined",
              "self-isolate at short period in student accommodation and food are received"
            ]],
            [24, "Students at Manchester Metropolitan University …", [
              "were given daily pocket money",
              "were requested to self-isolation",
              "ignored all rules",
              "were sent to hospitals"
            ]]
          ].map(([qNum, question, options]) => (
            <div key={qNum} className="question">
              <p>{qNum}. {question}</p>
              {options.map((opt, idx) => (
                <label key={idx}>
                  <input
                    type="radio"
                    name={`q${qNum}`}
                    value={["A", "B", "C", "D"][idx]}
                    checked={answers[qNum] === ["A", "B", "C", "D"][idx]}
                    onChange={() => handleChange(qNum, ["A", "B", "C", "D"][idx])}
                  />
                  {["A", "B", "C", "D"][idx]}) {opt}
                </label>
              ))}
            </div>
          ))}

          {/* Questions 25–29 (TRUE / FALSE / NOT GIVEN) */}
          {[25, 26, 27, 28, 29].map(qNum => (
            <div key={qNum} className="question">
              <p>
                {qNum}. {{
                  25: "The group Refund Us Now has succeeded in getting refunds for UK university students.",
                  26: "Students have lost, on average, 15% of their face-to-face study time with lecturers.",
                  27: "Only students and staff who have tested positive for Covid-19 have been told to self-isolate.",
                  28: "Universities recommended to students that they should attend the university in person.",
                  29: "Most of the Universities announced scholarship for freshman."
                }[qNum]}
              </p>

              {["TRUE", "FALSE", "NOT GIVEN"].map((opt, idx) => (
                <label key={idx}>
                  <input
                    type="radio"
                    name={`q${qNum}`}
                    value={["A", "B", "C"][idx]}
                    checked={answers[qNum] === ["A", "B", "C"][idx]}
                    onChange={() => handleChange(qNum, ["A", "B", "C"][idx])}
                  />
                  {["A", "B", "C"][idx]}) {opt}
                </label>
              ))}
            </div>
          ))}

        </div>
      </div>
    </div>
  );

  // Part 5
  const Part5 = () => {
    const handleCheck = () => {
      const results = calculateResults();
      alert(`Natijangiz: ${results.correct}/${results.total} (${results.percentage}%)`);
      setActivePart("results");
    };

    return (
      <div className="part5-container">
        <div className="content-wrapper">

          {/* LEFT SIDE */}
          <div className="content-left">
            <h3>For questions 30–35 read the text below.</h3>
            <h4><strong>Micro-Mobility in Urban Transport</strong></h4>

            <p>
              In contemporary urban planning, the concept of micro-mobility — including shared bicycles,
              e-scooters, and compact electric vehicles — has emerged as a practical response to rising
              environmental and social pressures. By replacing unnecessary car journeys with smaller,
              more efficient alternatives, such systems have the potential to ease road congestion and
              mitigate air pollution, both of which remain persistent challenges in densely populated areas.
            </p>

            <p>
              Equally significant is the role of digital innovation. Through the collection and analysis
              of real-time travel data, smart mobility platforms are able to regulate the flow of traffic
              with far greater precision than traditional methods. Adaptive traffic lights, predictive
              models of commuter demand, and automated routing systems all contribute to a smoother
              circulation of vehicles across the urban landscape.
            </p>

            <p>
              However, mobility is not merely a question of efficiency; it is also a matter of social
              equity. Many modern initiatives explicitly aim to design inclusive solutions that address
              the needs of disadvantaged groups, whether by providing affordable fares, accessible
              infrastructure, or alternative services for those living outside the city core. Yet such
              ambitions are frequently constrained by insufficient funding, as public budgets often
              struggle to keep pace with the growing demand for sustainable and equitable transport systems.
            </p>

            <p>
              Beyond these challenges, micro-mobility plays a strategic role in complementing existing
              public transport. By covering the so-called “first and last mile,” small vehicles enable
              commuters to reach bus stops, metro lines, or train stations more efficiently, thereby
              reinforcing the connectivity of the entire network.
            </p>

            <p>
              Ultimately, the future prosperity of cities will depend on their ability to adapt transport
              systems to changing needs. Demographic growth, climate concerns, and technological innovation
              will require flexible approaches. Those cities that successfully integrate micro-mobility
              with established public transport are likely not only to remain functional but to thrive
              as truly sustainable urban environments.
            </p>
          </div>

          {/* RIGHT SIDE */}
          <div className="content-right">
            <h4>Questions 30–33</h4>
            <p><strong>Write NO MORE THAN ONE WORD for each answer.</strong></p>

            <p className="question">
              30. Micro-mobility can help to reduce{" "}
              <input
                type="text"
                value={answers[30] || ""}
                onChange={(e) => handleChange(30, e.target.value)}
              />{" "}
              at roads and pollution in the city.
            </p>

            <p className="question">
              31. Smart mobility operate the{" "}
              <input
                type="text"
                value={answers[31] || ""}
                onChange={(e) => handleChange(31, e.target.value)}
              />{" "}
              of traffic according to database analysis.
            </p>

            <p className="question">
              32. Urban mobility initiatives guarantee{" "}
              <input
                type="text"
                value={answers[32] || ""}
                onChange={(e) => handleChange(32, e.target.value)}
              />{" "}
              for disadvantaged people.
            </p>

            <p className="question">
              33. Urban mobility transportation has a lack of{" "}
              <input
                type="text"
                value={answers[33] || ""}
                onChange={(e) => handleChange(33, e.target.value)}
              />.
            </p>

            <h4>Questions 34–35</h4>

            {[
              [34, "According to the passage, in what way does micro-mobility strengthen the efficiency of public transport?", [
                "By replacing the need for large-scale transport infrastructure",
                "By connecting commuters to main transport routes through first- and last-mile coverage",
                "By eliminating the necessity for funding in urban development",
                "By reducing demographic growth in city centers"
              ]],
              [35, "What does the writer suggest is essential for cities to thrive in the future?", [
                "Preserving traditional transport methods without alteration",
                "Expanding budgets without focusing on equity or sustainability",
                "Adapting transportation systems flexibly to meet changing demographic and environmental demands",
                "Reducing technological innovation to stabilize existing networks"
              ]]
            ].map(([qNum, question, options]) => (
              <div key={qNum} className="question">
                <p>{qNum}. {question}</p>
                {options.map((opt, idx) => (
                  <label key={idx}>
                    <input
                      type="radio"
                      name={`q${qNum}`}
                      value={["A", "B", "C", "D"][idx]}
                      checked={answers[qNum] === ["A", "B", "C", "D"][idx]}
                      onChange={() => handleChange(qNum, ["A", "B", "C", "D"][idx])}
                    />
                    {["A", "B", "C", "D"][idx]}) {opt}
                  </label>
                ))}
              </div>
            ))}

            <button onClick={handleCheck} className="check-btn">
              Check Answers
            </button>
          </div>

        </div>
      </div>
    );
  };



  // Results component
  const Results = () => {
    const results = calculateResults();

    return (
      <div className="results-container">
        <h1>📊 Test Natijalari</h1>
        <div className="score-box">
          <h2>Sizning natijangiz: {results.correct} / {results.total}</h2>
          <h3>Foiz: {results.percentage}%</h3>
          {results.percentage >= 70 ? (
            <p className="success">✅ Ajoyib natija! Siz yaxshi tayyorgarlik ko‘rgansiz!</p>
          ) : (
            <p className="improve">📚 Qayta urinib ko‘ring, yaxshilashingiz mumkin!</p>
          )}
        </div>

        <div className="details">
          <h3>📝 Batafsil natijalar:</h3>
          <table>
            <thead>
              <tr>
                <th>Savol</th>
                <th>Sizning javobi</th>
                <th>To‘g‘ri javob</th>
                <th>Holati</th>
              </tr>
            </thead>
            <tbody>
              {results.details.map((item, idx) => (
                <tr key={idx}>
                  <td>{item.question}</td>
                  <td>{item.userAnswer}</td>
                  <td>{item.correctAnswer}</td>
                  <td>{item.isCorrect ? '✅' : '❌'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <button onClick={() => setActivePart("part1")} className="retry-btn">
          🔄 Qaytadan boshlash
        </button>
      </div>
    );
  };

  // Render current part based on activePart state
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
          <button className={activePart === "part1" ? "active" : ""} onClick={() => setActivePart("part1")}>
            Part 1
          </button>
          <button className={activePart === "part2" ? "active" : ""} onClick={() => setActivePart("part2")}>
            Part 2
          </button>
          <button className={activePart === "part3" ? "active" : ""} onClick={() => setActivePart("part3")}>
            Part 3
          </button>
          <button className={activePart === "part4" ? "active" : ""} onClick={() => setActivePart("part4")}>
            Part 4
          </button>
          <button className={activePart === "part5" ? "active" : ""} onClick={() => setActivePart("part5")}>
            Part 5
          </button>
          <button className={activePart === "results" ? "active" : ""} onClick={() => setActivePart("results")}>
            Natijalar
          </button>
        </div>
        <div className={`timer ${timeLeft <= 300 ? "danger" : ""}`}>
          ⏱ {formatTime(timeLeft)}
        </div>
        <button
          onClick={() => {
            setTimeLeft(TEST_TIME);
            setActivePart("part1");
            setAnswers({});
          }}
          className="retry-btn"
        >
          🔄 Qaytadan boshlash
        </button>
      </nav>

      {renderContent()}
    </>
  );
}

export default Navbar;