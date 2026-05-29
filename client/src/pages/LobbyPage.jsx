import "./JoinPage.css";
import { useEffect, useState } from "react";
import API from "../api/roomApi";

function LobbyPage({ pin, setQuizStarted }) {
  const [room, setRoom] = useState(null);

  const fetchRoom = async () => {
    try {
      const response = await API.get(`/room/${pin}`);

      setRoom(response.data);

      // If another player starts the quiz,
      // automatically move everyone to QuestionPage
      if (response.data.state === "QUESTION") {
        setQuizStarted(true);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const startQuiz = async () => {
    console.log("BUTTON CLICKED");

    try {
      console.log("Sending request...");

      const response = await API.post(
        `/room/${pin}/start`
      );

      console.log("SUCCESS");
      console.log(response.data);

      alert("Quiz Started!");

      // Move to Question Page
      setQuizStarted(true);

    } catch (error) {
      console.log("FAILED");
      console.error(error);
    }
  };

  useEffect(() => {
    fetchRoom();

    const interval = setInterval(() => {
      fetchRoom();
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  if (!room) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="container">
      <div className="card">
        <h1>Kahoot Clone</h1>

        <h2>
          Room PIN: {room.pin}
        </h2>

        <h3>Players Joined</h3>

        {room.participants.map(
          (player, index) => (
            <p key={index}>
              {player.nickname}
            </p>
          )
        )}

        <button
          className="button"
          onClick={startQuiz}
        >
          Start Quiz
        </button>
      </div>
    </div>
  );
}

export default LobbyPage;