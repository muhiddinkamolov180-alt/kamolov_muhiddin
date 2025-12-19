// src/components/Results.jsx
import { useState, useEffect } from 'react';
import correctAnswers from '../data/correctAnswers';

function Results() {
    const [score, setScore] = useState(0);
    const [total, setTotal] = useState(0);
    const [details, setDetails] = useState([]);

    const calculateResults = () => {
        let correct = 0;
        let allQuestions = 0;
        const detailsList = [];

        // Har bir qismdan javoblarni o'qiyapmiz
        const parts = ['part1', 'part2', 'part3', 'part4', 'part5'];
        parts.forEach(part => {
            const answers = JSON.parse(localStorage.getItem(`${part}_answers`) || '{}');
            Object.keys(answers).forEach(qNum => {
                allQuestions++;
                const userAnswer = answers[qNum].toString().trim();
                const correctAnswer = correctAnswers[qNum].toString().trim();
                const isCorrect = userAnswer.toLowerCase() === correctAnswer.toLowerCase();

                if (isCorrect) correct++;

                detailsList.push({
                    question: qNum,
                    userAnswer,
                    correctAnswer,
                    isCorrect
                });
            });
        });

        setScore(correct);
        setTotal(allQuestions);
        setDetails(detailsList);
    };

    useEffect(() => {
        calculateResults();
    }, []);

    const percentage = total > 0 ? Math.round((score / total) * 100) : 0;

    return (
        <div className="results-container">
            <h1>Test Natijalari</h1>
            <div className="score-box">
                <h2>Sizning natijangiz: {score} / {total}</h2>
                <h3>Foiz: {percentage}%</h3>
                {percentage >= 70 ? <p>✅ Ajoyib natija!</p> : <p>📚 Yana bir bor urinib ko‘ring</p>}
            </div>

            <div className="details">
                <h3>Tafsilotlar:</h3>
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
                        {details.map((item, index) => (
                            <tr key={index}>
                                <td>{item.question}</td>
                                <td>{item.userAnswer}</td>
                                <td>{item.correctAnswer}</td>
                                <td>{item.isCorrect ? '✅' : '❌'}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <button onClick={() => window.location.reload()}>Yana urinish</button>
        </div>
    );
}

export default Results;




