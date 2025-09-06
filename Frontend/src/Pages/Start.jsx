// src/Home.jsx
import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaPlay } from 'react-icons/fa';
import { QuizContext } from '../Context/QuizHolder';

const Home = () => {
    const {start,setStart,setEnd,end} = useContext(QuizContext);
    // const navigate = useNavigate();

    // const startQuiz = () => {
    //     navigate('/quiz');
    // };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-purple-200 px-4">
            <div className="bg-white shadow-lg rounded-lg p-8 max-w-md w-full text-center">
                <h1 className="text-4xl font-bold text-gray-800 mb-4">Welcome to the Quiz!</h1>
                <p className="text-gray-600 text-lg mb-6">Test your knowledge with our fun and interactive quiz.</p>
                <button
                    onClick={() => setStart(true)}
                    // onClick={startQuiz}
                    className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-md text-lg font-medium hover:bg-blue-700 transition"
                >
                    <FaPlay /> Get Started
                </button>
            </div>
        </div>
    );
};

export default Home;
