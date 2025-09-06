import React, { useContext } from 'react';
import { FaTrophy, FaRedo, FaEye } from 'react-icons/fa';
import { QuizContext } from '../Context/QuizHolder';

const Result = ({ score = 8, totalQuestions = 10 }) => {
  const {correct, quizData, start} = useContext(QuizContext);
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
      <div className="bg-white shadow-md rounded-lg p-8 w-full max-w-md text-center">
        <h1 className="text-3xl font-bold mb-4 text-gray-800">Quiz Results</h1>

        {/* Icon */}
        <FaTrophy className="text-yellow-400 text-5xl mx-auto mb-4" />

        {/* Score */}
        <p className="text-xl font-semibold mb-2 text-gray-700">
          You scored <span className="text-blue-600">{correct}</span> / {quizData.length}
        </p>

        {/* Feedback */}
        <p className="text-lg font-medium text-green-600 mb-6">
          🎉 Great job! You did really well.
        </p>

        {/* Actions */}
        <div className="flex justify-center gap-4">
          <a
            href="/quiz"
            className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded transition"
          >
            <FaRedo onClick={() => start(false)} /> Retry
          </a>
          <a
            href="/review"
            className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded transition"
          >
            <FaEye /> Review Answers
          </a>
        </div>
      </div>
    </div>
  );
};

export default Result;
