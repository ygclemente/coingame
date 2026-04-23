const NameUser = () => {
   const data = {
    name: "Larah",
    age: 18,
    job: "Graphic Designer"
   }
    
    return(
        <div>
        <h1>Seu Nome: {data.name} <br />
            Sua Idade: {data.age} <br />
            Sua Profissão: {data.job} <br />
        </h1>
        </div>
    )
}

export default NameUser;