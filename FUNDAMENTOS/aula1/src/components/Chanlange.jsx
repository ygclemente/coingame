const Chanlange = () => {
    const n1 = 123
    const n2 = 4747
    const soma = n1+n2
    return(
        <div>
            <h1>Numero 1: {n1}, Numero 2: {n2}</h1>
            <div>
                <button onClick={() => console.log("O resultado da soma é: ", soma)}>Clica para somar</button>
                

            </div>
        </div>
    )
}

export default Chanlange; 