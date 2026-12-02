export default function Score({ score, totalQuestions, onRetakeQuiz }) {
  /* Calculate percentage: (score / total) * 100, then round to nearest whole number */
  const percentage = Math.round((score / totalQuestions) * 100);

  return (
    <div className="score-container">
      <h2>Quiz Completed!</h2>
      <p className="score-result">
        You scored <strong>{score}</strong> out of <strong>{totalQuestions}</strong>
      </p>
      {/* Display percentage score */}
      <p className="score-percentage">{percentage}%</p>
      {/* Button triggers the retake handler passed from parent component */}
      <button onClick={onRetakeQuiz} className="retake-btn">
        Retake Quiz
      </button>
    </div>
  );
}
