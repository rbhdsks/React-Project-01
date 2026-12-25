import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  
  const [count, setCount] = useState(0)
  let counter = 20
  const addValue=()=>{
    console.log("clicked", counter);
    counter=counter+1
  }
  return (
    <>
    <h1> Hii i am nitesh doing react with js</h1>
    <h5> counter value :{counter}</h5>
    <button onClick = {addValue}> Add value</button>
    <br/>
    <button> Remove value </button>

    </>
  )
}

export default App
