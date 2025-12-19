import { NavLink } from "react-router-dom"
import { useState } from "react"
import "../style/Part5.css"

function Part5() {
    const [answers, setAnswers] = useState({})

    const handleChange = (q, value) => {
        setAnswers(prev => ({ ...prev, [q]: value }))
    }

    const handleCheck = () => {
        console.log("Part 5 answers:", answers)
        alert("Answers saved! (console’da ko‘r)")
    }

    return (
        <div className="part5-container">

            {/* NAV */}
            <div className="parts-nav">
                <NavLink to="/" end>Part 1</NavLink>
                <NavLink to="/part2">Part 2</NavLink>
                <NavLink to="/part3">Part 3</NavLink>
                <NavLink to="/part4">Part 4</NavLink>
                <NavLink to="/part5" className="active">Part 5</NavLink>

                <div className="button">
                    <button onClick={handleCheck}>Check</button>
                </div>
            </div>

            <div className="content-wrapper">

                {/* LEFT TEXT */}
                <div className="content-left">
                    <h3>For questions 30–35 read the text below.</h3>
                    <h4><strong>Micro-Mobility in Urban Transport</strong></h4>

                    <p>
                        In contemporary urban planning, the concept of micro-mobility — including shared bicycles, e-scooters, and compact electric vehicles — has emerged as a practical response to rising environmental and social pressures. By replacing unnecessary car journeys with smaller, more efficient alternatives, such systems have the potential to ease road congestion and mitigate air pollution, both of which remain persistent challenges in densely populated areas.
                        <br /><br />
                        Equally significant is the role of digital innovation. Through the collection and analysis of real-time travel data, smart mobility platforms are able to regulate the flow of traffic with far greater precision than traditional methods. Adaptive traffic lights, predictive models of commuter demand, and automated routing systems all contribute to a smoother circulation of vehicles across the urban landscape.
                        <br /><br />
                        However, mobility is not merely a question of efficiency; it is also a matter of social equity. Many modern initiatives explicitly aim to design inclusive solutions that address the needs of disadvantaged groups, whether by providing affordable fares, accessible infrastructure, or alternative services for those living outside the city core. Yet such ambitions are frequently constrained by insufficient funding, as public budgets often struggle to keep pace with the growing demand for sustainable and equitable transport systems.
                        <br /><br />
                        Beyond these challenges, micro-mobility plays a strategic role in complementing existing public transport. By covering the so-called “first and last mile,” small vehicles enable commuters to reach bus stops, metro lines, or train stations more efficiently, thereby reinforcing the connectivity of the entire network.
                        <br /><br />
                        Ultimately, the future prosperity of cities will depend on their ability to adapt transport systems to changing needs. Demographic growth, climate concerns, and technological innovation will require flexible approaches. Those cities that successfully integrate micro-mobility with established public transport are likely not only to remain functional but to thrive as truly sustainable urban environments.
                    </p>
                </div>

                {/* RIGHT QUESTIONS */}
                <div className="content-right">

                    {/* FILL IN THE BLANKS */}
                    <h4>Questions 30–33</h4>
                    <p className="instruction">
                        <strong>Write NO MORE THAN ONE WORD for each answer.</strong>
                    </p>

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

                    {/* MULTIPLE CHOICE */}
                    <h4>Questions 34–35</h4>

                    <div className="question">
                        <p>34. How does micro-mobility strengthen public transport efficiency?</p>

                        {[
                            ["A", "By replacing large-scale transport infrastructure"],
                            ["B", "By connecting commuters through first- and last-mile coverage"],
                            ["C", "By eliminating funding needs"],
                            ["D", "By reducing demographic growth"],
                        ].map(([opt, text]) => (
                            <label key={opt} className="option">
                                <input
                                    type="radio"
                                    name="q34"
                                    checked={answers[34] === opt}
                                    onChange={() => handleChange(34, opt)}
                                />
                                <span>{opt})</span> {text}
                            </label>
                        ))}
                    </div>

                    <div className="question">
                        <p>35. What is essential for cities to thrive in the future?</p>

                        {[
                            ["A", "Preserving traditional transport only"],
                            ["B", "Expanding budgets without sustainability"],
                            ["C", "Adapting transport systems flexibly"],
                            ["D", "Reducing technological innovation"],
                        ].map(([opt, text]) => (
                            <label key={opt} className="option">
                                <input
                                    type="radio"
                                    name="q35"
                                    checked={answers[35] === opt}
                                    onChange={() => handleChange(35, opt)}
                                />
                                <span>{opt})</span> {text}
                            </label>
                        ))}
                    </div>

                </div>
            </div>
        </div>
    )
}

export default Part5
