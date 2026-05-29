function ScoreboardPage() {
  return (
    <div className="container">
      <div className="card">
        <h1>Quiz Finished</h1>

        <h2>Leaderboard</h2>

        <p>🥇 Sundram - 100</p>
        <p>🥈 Aman - 50</p>
        <p>🥉 Sher - 25</p>

        <button
          className="button"
          onClick={() => window.location.reload()}
        >
          Play Again
        </button>

      </div>
    </div>
  );
}

export default ScoreboardPage;