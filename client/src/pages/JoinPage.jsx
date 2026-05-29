import API from "../api/roomApi";
import "./JoinPage.css";
import { useState } from "react";

function JoinPage({ setJoinedPin }) {
  const [pin, setPin] = useState("");
  const [nickname, setNickname] = useState("");
const handleJoin = async () => {
  try {

    const response = await API.post(
      "/room/join",
      {
        pin,
        nickname
      }
    );

    console.log(response.data);

    setJoinedPin(pin);

  } catch (error) {

    console.error(error);

    alert("Unable to join room");

  }
};
  return (
  <div className="container">
    <div className="card">
      <h1>Kahoot Clone</h1>

      <h3>Join Room</h3>

      <input
        className="input"
        type="text"
        placeholder="Enter Room PIN"
        value={pin}
        onChange={(e) => setPin(e.target.value)}
      />

      <input
        className="input"
        type="text"
        placeholder="Enter Nickname"
        value={nickname}
        onChange={(e) => setNickname(e.target.value)}
      />

      <button className="button" onClick={handleJoin}>
        Join Room
      </button>
    </div>
  </div>
);
}

export default JoinPage;