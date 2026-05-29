import { useState } from "react";
import JoinPage from "./pages/JoinPage";
import LobbyPage from "./pages/LobbyPage";
import QuestionPage from "./pages/QuestionPage";

function App() {
  const [joinedPin, setJoinedPin] = useState(null);
  const [quizStarted, setQuizStarted] = useState(false);

  // Show Question Page after quiz starts
  if (quizStarted) {
    return <QuestionPage />;
  }

  // Show Lobby after joining a room
  if (joinedPin) {
    return (
      <LobbyPage
        pin={joinedPin}
        setQuizStarted={setQuizStarted}
      />
    );
  }

  // Show Join Page initially
  return (
    <JoinPage
      setJoinedPin={setJoinedPin}
    />
  );
}

export default App;