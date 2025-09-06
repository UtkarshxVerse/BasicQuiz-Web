import React, { useContext } from 'react'
import Start from './Pages/Start'
import Quiz from './Pages/Quiz'
import Result from './Pages/Result'
import { QuizContext } from './Context/QuizHolder'

export default function App() {
  const { start, end } = useContext(QuizContext);

  return (
    <div>
      {
        end == false ?
      <>
        {
          start ? <Quiz /> : <Start />
        }
      </>
      :
      <Result />
      }
    </div>
  )
}
