export default function Question({
  question,
  selectedOption,
  onOptionChange,
  onSubmit,
}) {
  return (
    <div className="question-container">
      <h2>{question.question}</h2>
      <form onSubmit={onSubmit}>
        {/* Array.map() loops through options array and renders each one as a radio button */}
        {question.options.map((option, index) => (
          <div key={index} className="option">
            <label>
              <input
                type="radio"
                name="option"
                value={option}
                checked={selectedOption === option}
                onChange={onOptionChange}
              />
              {option}
            </label>
          </div>
        ))}
        <button type="submit" disabled={!selectedOption}>
          Next
        </button>
      </form>
    </div>
  );
}
