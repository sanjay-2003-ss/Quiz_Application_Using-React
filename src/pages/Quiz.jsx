import React, { useState , useEffect} from 'react'
import { useNavigate } from 'react-router-dom';

const questions = [
  {
    question: "What is React?",
    options: ["Library", "Framework", "Language"],
    answer: "Library",
  },
  {
    question: "Who developed React?",
    options: ["Google", "Facebook", "Microsoft"],
    answer: "Facebook",
  },
];

export const Quiz = ({ setScore, user }) => {
  const [questionIndex, setQuestionIndex] = useState(0);
   const navigator = useNavigate();
    
    useEffect(()=>{ if(!user){
      navigator("/");
     }},[user])

  const handleAnswer = (selectedAnswer) => {
    const isCorrect = selectedAnswer === questions[questionIndex].answer;

    if (isCorrect) {
      setScore((prevScore) => prevScore + 1);
    }
    if(questionIndex < questions.length -1){
       setQuestionIndex((prevIndex) => prevIndex + 1);
    }else{
      navigator("/result")
    }
   
  };

  // prevent crash if index goes beyond questions length
  if (questionIndex >= questions.length) {
    return (
      <div>
        <h1>Quiz Finished!</h1>
        <a href="/Home">
          <button>Back to Home</button>
        </a>
      </div>
    );
  }

  return (
    <div>
      <h1>Quiz Page...!</h1>
      <h2>
        {questionIndex + 1}. {questions[questionIndex].question}
      </h2>
      {questions[questionIndex].options.map((option, index) => (
        <button key={index} onClick={() => handleAnswer(option)}>
          {option}
        </button>
      ))}
      <br />
      <br />
      <a href="/Home">
        <button>Back to Home</button>
      </a>
    </div>
  );
};

export default Quiz;
