import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import TaskList from './TaskList'
import Form from './Form'
import ItemsList from './ItemsList'

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
      <Form/>
      <ItemsList/>
    </>
  )
}

export default App
