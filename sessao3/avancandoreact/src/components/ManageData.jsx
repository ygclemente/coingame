import {useState}from 'react'

const ManageData = () => {

    let someData = 0

    const [number, setNumber] = useState(0)

  return (
    <div>
      <h1>Valor: {number}</h1>
      <div>
        
        <button onClick = {() => {setNumber(5)}}>+5</button>
      </div>
      <div>
        <button onClick = {() => {setNumber(1)}}>+1</button>
      </div>
      <div>
        <button onClick = {() => {setNumber(0)}}>Zerar +0</button>
      </div>
    </div>
  )
}

export default ManageData
