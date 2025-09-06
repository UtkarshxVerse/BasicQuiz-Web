import React, { use, useContext, useState } from 'react'
import { FaQuestionCircle } from 'react-icons/fa';
import { QuizContext } from '../Context/QuizHolder';

export default function Quiz() {
    const [current, setCurrent] = useState(0);
    const { correct } = useContext(QuizContext);

    return (
        <div className='w-full h-screen flex justify-center items-center bg-gradient-to-r from-purple-500 to-pink-500'>
            <Box current={current} quesHandler={setCurrent} />
        </div>
    )
}

const Box = ({ current, quesHandler }) => {
    const { quizData, correct, setCorrect, setEnd } = useContext(QuizContext);
    const [ans, setAns] = useState("");

    const saveNextHandler = () => {
        if (quizData[current].answer == ans) {
            setCorrect(correct + 1);
        }
        setAns("");
        if ((current + 1) == quizData.length) {
            alert("Quiz Ended");
        } else {
            quesHandler(current + 1);
        }
    }

    const previousHandler = () => {
        if ((current) == 0) {
            alert("Cant go back");
        } else {
            quesHandler(current - 1);
        }
    }

    return (
        (
            <div className="min-h-fit flex items-center justify-center bg-gray-100">
                <div className="bg-white shadow-xl rounded-lg p-8 max-w-xl w-full">
                    {/* Header */}
                    <div className="flex items-center gap-2 text-blue-600 mb-4">
                        <FaQuestionCircle className="text-2xl" />
                        <h2 className="text-2xl font-semibold">Question {current + 1} of 10</h2>
                    </div>

                    {/* Question Text */}
                    <p className="text-lg font-bold text-gray-800 mb-6">
                        {quizData[current].question}
                    </p>

                    {/* Options */}
                    <div className="space-y-4">
                        <button onClick={() => setAns("A")} className={`w-full text-left px-4 py-3 ${ans == 'A' ? 'bg-yellow-500' : ''} bg-gray-100 rounded-md hover:bg-yellow-100 transition duration-200`}>
                            A. {quizData[current].options.A}
                        </button>
                        <button onClick={() => setAns("B")} className={`w-full text-left px-4 py-3 ${ans == 'B' ? 'bg-yellow-500' : ''} bg-gray-100 rounded-md hover:bg-yellow-100 transition duration-200`}>
                            B. {quizData[current].options.B}
                        </button>
                        <button onClick={() => setAns("C")} className={`w-full text-left px-4 py-3 ${ans == 'C' ? 'bg-yellow-500' : ''} bg-gray-100 rounded-md hover:bg-yellow-100 transition duration-200`}>
                            C. {quizData[current].options.C}
                        </button>
                        <button onClick={() => setAns("D")} className={`w-full text-left px-4 py-3 ${ans == 'D' ? 'bg-yellow-500' : ''} bg-gray-100 rounded-md hover:bg-yellow-100 transition duration-200`}>
                            D. {quizData[current].options.D}
                        </button>
                    </div>

                    {/* Navigation */}
                    <div className="mt-8 flex justify-between">
                        {
                            (current+1) == quizData.length ?
                                <div className='flex justify-between w-full'>
                                    <button onClick={previousHandler} className={` ${current == 0 ? "bg-gray-400 text-gray-700 hover:bg-gray-400" : "bg-blue-600 text-white hover:bg-blue-700"} px-6 py-2 rounded transition`}>
                                        Previous
                                    </button>
                                    <button onClick={() => setEnd(true)} className="bg-red-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition">
                                        Submit
                                    </button>
                                    <button onClick={saveNextHandler} className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition">
                                        Save & Next
                                    </button>
                                </div>
                                :
                                <div className='flex justify-between w-full'>
                                    <button onClick={previousHandler} className={` ${(current) === 0 ? "bg-gray-400 text-gray-700 hover:bg-gray-400" : "bg-blue-600 text-white hover:bg-blue-700"} px-6 py-2 rounded transition`}>
                                        Previous
                                    </button>
                                    <button onClick={saveNextHandler} className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition">
                                        Save & Next
                                    </button>
                                </div>
                        }
                    </div>
                </div>
            </div>
        )
    )
}
