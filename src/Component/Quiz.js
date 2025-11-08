import React, { useState, useEffect } from 'react';
import QuestionList from './QuestionList';
import './Quiz.css';

export default function Quiz() {
  const allQuestions = [
    { question: "What is the capital of India?", options: ['Mumbai', 'Kolkata', 'New Delhi', 'Chennai'], answer: 'New Delhi' },
    { question: "Who is known as the Father of the Nation in India?", options: ['Jawaharlal Nehru', 'Sardar Patel', 'Mahatma Gandhi', 'Subhas Chandra Bose'], answer: 'Mahatma Gandhi' },
    { question: "Which is the largest planet in our solar system?", options: ['Earth', 'Mars', 'Jupiter', 'Saturn'], answer: 'Jupiter' },
    { question: "Who wrote the National Anthem of India?", options: ['Rabindranath Tagore', 'Bankim Chandra Chatterjee', 'Sarojini Naidu', 'Subhas Chandra Bose'], answer: 'Rabindranath Tagore' },
    { question: "Which country is known as the Land of the Rising Sun?", options: ['India', 'China', 'Japan', 'Thailand'], answer: 'Japan' },
    { question: "Which is the smallest continent in the world?", options: ['Europe', 'Australia', 'Antarctica', 'South America'], answer: 'Australia' },
    { question: "Who invented the telephone?", options: ['Alexander Graham Bell', 'Thomas Edison', 'Nikola Tesla', 'Isaac Newton'], answer: 'Alexander Graham Bell' },
    { question: "What is the national animal of India?", options: ['Elephant', 'Peacock', 'Tiger', 'Lion'], answer: 'Tiger' },
    { question: "Which gas do plants absorb during photosynthesis?", options: ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Hydrogen'], answer: 'Carbon dioxide' },
    { question: "How many states are there in India?", options: ['28', '29', '30', '27'], answer: '28' },
    { question: "Who was the first person to step on the Moon?", options: ['Yuri Gagarin', 'Neil Armstrong', 'Buzz Aldrin', 'Michael Collins'], answer: 'Neil Armstrong' }
  ];

  // --- State variables ---
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [currentAnswer, setCurrentAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [quizOver, setQuizOver] = useState(false);

  // --- Select 7 random questions when component mounts ---
  useEffect(() => {
    const shuffled = [...allQuestions].sort(() => Math.random() - 0.5);
    setQuestions(shuffled.slice(0, 7));
  }, []);

  const handleClick = (option) => {
    setCurrentAnswer(option);
    if (option === questions[currentQuestionIndex].answer) {
      setScore(score + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex + 1 < questions.length) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setCurrentAnswer(null);
    } else {
      setQuizOver(true);
    }
  };

  const restartQuiz = () => {
    const shuffled = [...allQuestions].sort(() => Math.random() - 0.5);
    setQuestions(shuffled.slice(0, 7));
    setCurrentQuestionIndex(0);
    setCurrentAnswer(null);
    setScore(0);
    setQuizOver(false);
  };

  // --- Render ---
  if (questions.length === 0) return <div className="App">Loading...</div>;

  return (
    <div className="App">
      {!quizOver ? (
        <div className="quiz-container">
          <h3>Question {currentQuestionIndex + 1} of {questions.length}</h3>
          <QuestionList
            question={questions[currentQuestionIndex].question}
            options={questions[currentQuestionIndex].options}
            handleClick={handleClick}
            currentAnswer={currentAnswer}
          />
          <button
            disabled={currentAnswer === null}
            className={currentAnswer === null ? 'button-disable' : 'button'}
            onClick={handleNextQuestion}
          >
            {currentQuestionIndex === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
          </button>
        </div>
      ) : (
        <div className="score-screen">
          <h2>Your Score: {score} / {questions.length}</h2>
          <button className="restart-btn" onClick={restartQuiz}>
            Restart Quiz
          </button>
        </div>
      )}
    </div>
  );
}
