import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import City from './assets/city.jpg'
import './App.css'
import ManageData from './components/ManageData'
import ListRender from './components/ListRender'
import ConditionalRender from './components/ConditionalRender'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Sessão 3</h1>
      <img src="./img.jpg" alt="fundo" />
      <img src={City} alt="cidade" />
      <ManageData/>
      <ListRender/>
      <ConditionalRender/>
    </>
  )
}

export default App
