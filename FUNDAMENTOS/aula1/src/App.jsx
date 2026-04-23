import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
// components
import BotaoClique from './components/FirstComponent'
import NameUser from './components/NomeUser'
import LarahLinda from './components/LarahLinda.jsx'
import Events from './components/Events.jsx'
import Chanlange from './components/Chanlange.jsx'



import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Fundamentos React</h1>
      <BotaoClique/>
      <NameUser/>
      <LarahLinda/> 
      <Events/>
      <Chanlange/>
    </>

  )
}

export default App
