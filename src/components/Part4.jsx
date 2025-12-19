import { NavLink } from "react-router-dom"
import { useState } from "react"
import "../style/Part4.css"

function Part4() {
    const [answers, setAnswers] = useState({})

    const handleChange = (q, value) => {
        setAnswers({ ...answers, [q]: value })
    }

    return (
        <div className="part4-container">

            {/* NAV */}
            <div className="parts-nav">
                <NavLink to="/" end>Part 1</NavLink>
                <NavLink to="/part2">Part 2</NavLink>
                <NavLink to="/part3">Part 3</NavLink>
                <NavLink to="/part4" className="active">Part 4</NavLink>
                <NavLink to="/part5">Part 5</NavLink>
            </div>

            <div className="content-wrapper">

                {/* LEFT TEXT */}
                <div className="content-left">
                    <h3>Read the text for questions 21–29</h3>
                    <h4>Covid-19 in UK</h4>

                    <p>
                        A group of UK university students are demanding partial refunds of their university fees, due to the coronavirus restrictions which have severely limited their university experience. This comes at a time when over 2,600 students and staff in 50 universities have confirmed cases of Covid-19. Thousands of students have been told to self-isolate, while face-to-face lessons have been replaced by online lectures. The group has been asking for a 15% cash refund for all students who have been told lies and forced to comply with strict rules by their universities. The fifteen percent corresponds to the amount by which online learning was found to be less effective than in-person teaching, according to one international study.
                        <br /> <br />   At the beginning of the term, students were encouraged to attend campus. They were promised a safe university experience involving a blend of online and face-to-face teaching. Instead, many have been forced to stay inside halls of residence, socializing only with the students with whom they share kitchen and bathroom facilities. Many of them feel they have been abandoned and mistreated. At Manchester Metropolitan University, where 1,700 students in two accommodation blocks were told to self-isolate after more than 120 tested positive, there are reports of security guards stopping students from leaving their halls, even when they were no longer required to self-isolate. Meanwhile, students at Leeds University were left without cleaning supplies or information about how to buy food or take out rubbish. They were also prevented from using laundry services and instead were told to buy more clothes or wash their clothes in the sink.
                        <br /> <br />  Many students question why they were encouraged to return to university at all, given the availability of online learning. Outbreaks at universities were, they say, inevitable, and students shouldn’t have been encouraged to attend in person. University staff, meanwhile, have their own concerns. Staff at Northumbria University, for example, want more Covid-19 tests and more online teaching to allow for thorough cleaning and support teaching to take place and protect the health of themselves and their families.
                        <br /> <br />  They have cause for concern. Covid-19 can spread very easily in student accommodation. It’s also very hard to monitor and enforce students’ activities there, unlike in the bars and restaurants that they are forbidden to visit. Despite hefty fines for breaking government rules of remaining in household groups, some students are organizing parties for 20–25 people. The students who have tested positive to the virus feel most free to socialize with others who test positive. Some students feel they are better off catching the disease while they are among other young, healthy people and away from more vulnerable family members. Other students, however, keep to the rules. They use their isolation to bond with housemates or entertain themselves online. But inevitably, some are feeling mental and emotional strain as well as anger and frustration over their less-than-perfect university experience.
                        <br /> <br />  Will they get a refund? There are calls for students to get money back if the quality of their learning is severely impacted by the new conditions. However, students receiving adequate online learning and access to appropriate library and research facilities are ineligible. Meanwhile, students who have been told to self-isolate at short notice in student accommodation are receiving food, essential items and some financial assistance. It seems that students will have to accept their unfortunate university experience as just another unwelcome impact of the Covid-19 outbreak.
                    </p>
                </div>

                {/* RIGHT QUESTIONS */}
                <div className="content-right">
                    {/* MULTIPLE CHOICE */}

                    {/* MULTIPLE CHOICE 21–24 */}

                    <div className="question">
                        <p>21. Some students in universities …</p>
                        {["A", "B", "C", "D"].map(opt => (
                            <label key={opt}>
                                <input
                                    type="radio"
                                    name="q21"
                                    onChange={() => handleChange(21, opt)}
                                />
                                <span>{opt})</span>
                                {{
                                    A: "were not well informed with sanitary rules",
                                    B: "were well equipped",
                                    C: "were forced to study online",
                                    D: "were not given financial assistance"
                                }[opt]}
                            </label>
                        ))}
                    </div>

                    <div className="question">
                        <p>22. Most of the university students were prevented to pay a visit …</p>
                        {["A", "B", "C", "D"].map(opt => (
                            <label key={opt}>
                                <input
                                    type="radio"
                                    name="q22"
                                    onChange={() => handleChange(22, opt)}
                                />
                                <span>{opt})</span>
                                {{
                                    A: "university campus",
                                    B: "entertainment places",
                                    C: "to their dormitory",
                                    D: "their own homeland"
                                }[opt]}
                            </label>
                        ))}
                    </div>

                    <div className="question">
                        <p>23. Students at Leeds University …</p>
                        {["A", "B", "C", "D"].map(opt => (
                            <label key={opt}>
                                <input
                                    type="radio"
                                    name="q23"
                                    onChange={() => handleChange(23, opt)}
                                />
                                <span>{opt})</span>
                                {{
                                    A: "were deprived of essential cleaning supplies and information about food and rubbish",
                                    B: "were self-isolated more than a month with university staff",
                                    C: "organized party for 30 people and were fined",
                                    D: "self-isolated for a short period and received food"
                                }[opt]}
                            </label>
                        ))}
                    </div>

                    <div className="question">
                        <p>24. Students at Manchester Metropolitan University …</p>
                        {["A", "B", "C", "D"].map(opt => (
                            <label key={opt}>
                                <input
                                    type="radio"
                                    name="q24"
                                    onChange={() => handleChange(24, opt)}
                                />
                                <span>{opt})</span>
                                {{
                                    A: "were given daily pocket money",
                                    B: "were requested to self-isolate",
                                    C: "ignored all rules",
                                    D: "were sent to hospitals"
                                }[opt]}
                            </label>
                        ))}
                    </div>

                    {/* TRUE / FALSE / NOT GIVEN 25–29 (A B C) */}

                    <div className="question">
                        <p>25. The group Refund Us Now has succeeded in getting refunds for UK university students.</p>
                        {["A", "B", "C"].map(opt => (
                            <label key={opt}>
                                <input
                                    type="radio"
                                    name="q25"
                                    onChange={() => handleChange(25, opt)}
                                />
                                <span>{opt})</span>
                                {{
                                    A: "True",
                                    B: "False",
                                    C: "Not given"
                                }[opt]}
                            </label>
                        ))}
                    </div>

                    <div className="question">
                        <p>26. Students have lost, on average, 15% of their face-to-face study time with lecturers.</p>
                        {["A", "B", "C"].map(opt => (
                            <label key={opt}>
                                <input
                                    type="radio"
                                    name="q26"
                                    onChange={() => handleChange(26, opt)}
                                />
                                <span>{opt})</span>
                                {{
                                    A: "True",
                                    B: "False",
                                    C: "Not given"
                                }[opt]}
                            </label>
                        ))}
                    </div>

                    <div className="question">
                        <p>27. Only students and staff who tested positive for Covid-19 were told to self-isolate.</p>
                        {["A", "B", "C"].map(opt => (
                            <label key={opt}>
                                <input
                                    type="radio"
                                    name="q27"
                                    onChange={() => handleChange(27, opt)}
                                />
                                <span>{opt})</span>
                                {{
                                    A: "True",
                                    B: "False",
                                    C: "Not given"
                                }[opt]}
                            </label>
                        ))}
                    </div>

                    <div className="question">
                        <p>28. Universities recommended students attend the university in person.</p>
                        {["A", "B", "C"].map(opt => (
                            <label key={opt}>
                                <input
                                    type="radio"
                                    name="q28"
                                    onChange={() => handleChange(28, opt)}
                                />
                                <span>{opt})</span>
                                {{
                                    A: "True",
                                    B: "False",
                                    C: "Not given"
                                }[opt]}
                            </label>
                        ))}
                    </div>

                    <div className="question">
                        <p>29. Most universities announced scholarships for freshmen.</p>
                        {["A", "B", "C"].map(opt => (
                            <label key={opt}>
                                <input
                                    type="radio"
                                    name="q29"
                                    onChange={() => handleChange(29, opt)}
                                />
                                <span>{opt})</span>
                                {{
                                    A: "True",
                                    B: "False",
                                    C: "Not given"
                                }[opt]}
                            </label>
                        ))}
                    </div>

                </div>
            </div>
        </div>
    )
}

export default Part4
