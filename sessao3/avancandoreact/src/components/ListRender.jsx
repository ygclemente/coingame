import { useState } from "react"

const ListRender = () => {
    

    const[users, setUsers] = useState([
        {id: 1, name: "João", age: 44},
        {id: 2, name: "Yago", age: 18},
        {id: 3, name: "Larah", age: 19},
    ])

    const deleteRandom = () => {
        const randomNumber = Math.floor(Math.random() * 4)

        setUsers((prevUsers) => {
            return prevUsers.filter((user) => randomNumber !== user.id)
        })
    }

  return (
    <div>
        <ul>
            {users.map((user)=>(
                <li key={user.id}>
                    {user.name} - {user.age}
                </li>
            ))}
        </ul>
        <button onClick={deleteRandom}>Delete Ramdom User</button>
      </div>
    
  )
}

export default ListRender
