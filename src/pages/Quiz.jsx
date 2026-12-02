import { useState } from "react";
import Question from "../Components/Question";
import qBank from "../Components/QuestionBank";
import Score from "../Components/Score";
import "../styles/Quiz.css";

export default function Quiz() {
  /* useState creates state variables. Format: const [value, setValue] = useState(initialValue) */
  const [currentQuestion, setCurrentQuestion] = useState(0); // Tracks which question (0-4)
  const [selectedOption, setSelectedOption] = useState(""); // Stores user's selected answer
  const [score, setScore] = useState(0); // Tracks number of correct answers
  const [quizEnd, setQuizEnd] = useState(false); // Shows if quiz is finished

  /* Updates selectedOption when user clicks a radio button */
  const handleOptionChange = (e) => {
    setSelectedOption(e.target.value);
  };

  /* Runs when user submits the form */
  const handleFormSubmit = (e) => {
    e.preventDefault(); // Prevents page reload
    checkAnswer();
    handleNextQuestion();
  };

  /* Compares user's answer to correct answer and updates score */
  const checkAnswer = () => {
    if (selectedOption === qBank[currentQuestion].answer) {
      /* setScore with prevScore ensures we're using the latest score value */
      setScore((prevScore) => prevScore + 1);
    }
  };

  /* Moves to next question or ends quiz */
  const handleNextQuestion = () => {
    if (currentQuestion + 1 < qBank.length) {
      /* Use prevQuestion to ensure we're updating from latest state value */
      setCurrentQuestion((prevQuestion) => prevQuestion + 1);
      setSelectedOption(""); // Reset selection for next question
    } else {
      setQuizEnd(true); // Quiz is complete, show score screen
    }
  };

  /* Resets all state to start quiz over */
  const handleRetakeQuiz = () => {
    setCurrentQuestion(0);
    setSelectedOption("");
    setScore(0);
    setQuizEnd(false);
  };

  return (
    <main className="quiz-page">
      <div className="quiz-container">
        <h1 className="quiz-title">CJD Knowledge Quiz</h1>
        {/* Ternary operator: if quizEnd is false, show Question; otherwise show Score */}
        {!quizEnd ? (
          <Question
            question={qBank[currentQuestion]}
            selectedOption={selectedOption}
            onOptionChange={handleOptionChange}
            onSubmit={handleFormSubmit}
          />
        ) : (
          <Score
            score={score}
            totalQuestions={qBank.length}
            onRetakeQuiz={handleRetakeQuiz}
          />
        )}
      </div>
    </main>
  );
}
