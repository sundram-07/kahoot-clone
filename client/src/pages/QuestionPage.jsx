import { useState } from "react";
import ScoreboardPage from "./ScoreboardPage";

function QuestionPage() {
  const [selected, setSelected] = useState("");
  const [showScoreboard, setShowScoreboard] = useState(false);

  if (showScoreboard) {
    return <ScoreboardPage />;
  }

  const question = {
    text: "What is the capital of India?",
    options: [
      "Delhi",
      "Mumbai",
      "Chennai",
      "Kolkata"
    ]
  };

  return (
    <div className="container">
      <div className="card">
        <h1>{question.text}</h1>

        {question.options.map((option) => (
          <button
            key={option}
            className="button"
            onClick={() => setSelected(option)}
            style={{
              marginBottom: "10px"
            }}
          >
            {option}
          </button>
        ))}

        <h3>
          Selected: {selected}
        </h3>

        <button
          className="button"
          onClick={() => {
            if (!selected) {
              alert("Please select an answer");
              return;
            }

            alert(`Answer Submitted: ${selected}`);
            setShowScoreboard(true);
          }}
        >
          Submit Answer
        </button>

      </div>
    </div>
  );
}

export default QuestionPage;