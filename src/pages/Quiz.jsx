import { useState } from "react";
import { useParams } from "react-router-dom";

function Quiz() {
  const { id } = useParams();

  const quizData = {
    1: [
      {
        id: 1,
        question: "What is React?",
        options: ["Library", "Framework", "Database", "Language"],
        answer: "Library",
      },
    ],

    2: [
      {
        id: 2,
        question: "Java is a ?",
        options: ["Language", "Browser", "Database", "OS"],
        answer: "Language",
      },
    ],

    3: [
      {
        id: 3,
        question: "Spring Boot is used for ?",
        options: [
          "Backend Development",
          "Gaming",
          "Database",
          "Networking",
        ],
        answer: "Backend Development",
      },
    ],
  };

  const questions = quizData[id] || [];

  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);

  const handleChange = (questionId, option) => {
    setAnswers({
      ...answers,
      [questionId]: option,
    });
  };

  const handleSubmit = () => {
    let total = 0;

    questions.forEach((q) => {
      if (answers[q.id] === q.answer) {
        total++;
      }
    });

    setScore(total);
  };

  return (
    <div className="container">
      <h1>📝 Quiz</h1>

      {questions.map((q) => (
        <div className="quiz-card" key={q.id}>
          <h3>{q.question}</h3>

          {q.options.map((option, index) => (
            <div key={index}>
              <label>
                <input
                  type="radio"
                  name={`question-${q.id}`}
                  value={option}
                  onChange={() =>
                    handleChange(q.id, option)
                  }
                />
                {" "}{option}
              </label>
            </div>
          ))}
        </div>
      ))}

      {questions.length > 0 && (
        <button
          className="btn"
          onClick={handleSubmit}
        >
          Submit Quiz
        </button>
      )}

      {score !== null && (
        <div
          style={{
            marginTop: "20px",
            padding: "20px",
            background: "white",
            borderRadius: "10px",
          }}
        >
          <h2>
            🎉 Your Score: {score} / {questions.length}
          </h2>
        </div>
      )}
    </div>
  );
}

export default Quiz;