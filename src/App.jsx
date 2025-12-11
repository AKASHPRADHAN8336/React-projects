
import { useState } from 'react'
import './App.css'

function App() {


  let [counter , setCounter]=useState(0)


  const addCounter = () =>{

    setCounter(counter+1)

  }
  
  const subCounter = () =>{

    setCounter(counter-1)
    
  }

  return (
    <>


    <h1>Project 1</h1>


    <h2>counter : {counter}</h2>


    <button onClick={addCounter}>ADD</button>

    <button onClick={subCounter}>SUB</button>
     
    </>
  )
}

export default App
