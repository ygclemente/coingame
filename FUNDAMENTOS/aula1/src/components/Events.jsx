const Events = () => {

    const handleMyEvent = () => {
        console.log("a")
    }


    return(
        <div>
            <div>
                <button onClick = {handleMyEvent}>Clique Aqui</button>
            </div>
            <div>
                <button onClick = {() => console.log("Ativou")}>Clique em mim também!</button>
            </div>
        </div>
    )
}
export default Events;