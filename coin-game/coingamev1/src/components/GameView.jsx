import React, { useState } from 'react'

export default function Game(){

    //Declara os valores de inicio
    const [moedas, setMoedas] = useState(0)
    const [valorClique, setValorClique] = useState(1)
    const [renascimentos, setRenascimentos] = useState(0)
    const [multiplicador, setMultiplicador] = useState(1)
    
    // Função para clicar
    function clicar(){
        setMoedas(moedas + valorClique)
    }
    
    //Função para comprar PowerUps
    function comprarUmPowerUp(){
        if(moedas >= custoUm){
            setMoedas(moedas - custoUm)
            setValorClique(valorClique + 2)
            setMultiplicador(multiplicador + 2)
        }
        else{
            alert("Você não tem moedas suficientes")
        }
    }
     function comprarDoisPowerUp(){
        if(moedas >= custoDois){
            setMoedas(moedas - custoDois)
            setValorClique(valorClique + 10)
            setMultiplicador(multiplicador + 10)
        }
        else{
            alert("Você não tem moedas suficientes")
        }
    }
     function comprarTresPowerUp(){
        if(moedas >= custoTres){
            setMoedas(moedas - custoTres)
            setValorClique(valorClique + 25)
            setMultiplicador(multiplicador + 25)
        }
        else{
            alert("Você não tem moedas suficientes")
        }
    }
     function comprarQuatroPowerUp(){
        if(moedas >= custoQuatro){
            setMoedas(moedas - custoQuatro)
            setValorClique(valorClique + 50)
            setMultiplicador(multiplicador + 50)
        }
        else{
            alert("Você não tem moedas suficientes")
        }
    }
     function comprarCincoPowerUp(){
        if(moedas >= custoCinco){
            setMoedas(moedas - custoCinco)
            setValorClique(valorClique + 150)
            setMultiplicador(multiplicador + 150)
        }
        else{
            alert("Você não tem moedas suficientes")
        }
    }
     function comprarSeisPowerUp(){
        if(moedas >= custoSeis){
            setMoedas(moedas - custoSeis)
            setValorClique(valorClique + 500)
            setMultiplicador(multiplicador + 500)
        }
        else{
            alert("Você não tem moedas suficientes")
        }
    }
     function comprarSetePowerUp(){
        if(moedas >= custoSete){
            setMoedas(moedas - custoSete)
            setValorClique(valorClique + 1500)
            setMultiplicador(multiplicador + 1500)
        }
        else{
            alert("Você não tem moedas suficientes")
        }
    }
     function comprarOitoPowerUp(){
        if(moedas >= custoOito){
            setMoedas(moedas - custoOito)
            setValorClique(valorClique + 3500)
            setMultiplicador(multiplicador + 3500)
        }
        else{
            alert("Você não tem moedas suficientes")
        }
    }
     function comprarNovePowerUp(){
        if(moedas >= custoNove){
            setMoedas(moedas - custoNove)
            setValorClique(valorClique + 8500)
            setMultiplicador(multiplicador + 8500)
        }
        else{
            alert("Você não tem moedas suficientes")
        }
    }
     function comprarDezPowerUp(){
        if(moedas >= custoDez){
            setMoedas(moedas - custoDez)
            setValorClique(valorClique + 15500)
            setMultiplicador(multiplicador + 15550)
        }
        else{
            alert("Você não tem moedas suficientes")
        }
    }
     function comprarOnzePowerUp(){
        if(moedas >= custoOnze){
            setMoedas(moedas - custoOnze)
            setValorClique(valorClique + 35000)
            setMultiplicador(multiplicador + 35000)
        }
        else{
            alert("Você não tem moedas suficientes")
        }
    }
    // Valores PowerUps
    const custoUm = 50
    const custoDois = 250
    const custoTres = 1350
    const custoQuatro = 5500
    const custoCinco = 13500
    const custoSeis = 25500
    const custoSete = 50000
    const custoOito = 150000
    const custoNove = 500000
    const custoDez = 1000000
    const custoOnze = 2500000
    const custoRenascer = 9999999

    function renascer(){
        if(moedas >= custoRenascer){
            setMoedas(moedas - moedas)
            setValorClique(valorClique + 1000000)
            setRenascimentos(renascimentos + 1)
            setMultiplicador(multiplicador + 1000000)
        }
        else{
            alert("Não pode renascer")
        }
    }
    
    return(
    <div className="game">
  <div className="moedas">
    <h1 className="titulo-moedas">Moedas: {moedas}</h1>
     <h1 className="titulo-moedas">Renascimentos: {renascimentos}</h1>
     <h1 className="titulo-moedas">Multiplicador: {multiplicador}x</h1>

    <button onClick={clicar} className="btn-click">
      Clique
    </button>

    <div className="powerUps">
      <div className="upgrade">
        <button onClick={comprarUmPowerUp}>+2</button>
        <span>R$50</span>
      </div>

      <div className="upgrade">
        <button onClick={comprarDoisPowerUp}>+10</button>
        <span>R$250</span>
      </div>

      <div className="upgrade">
        <button onClick={comprarTresPowerUp}>+25</button>
        <span>R$1.350</span>
      </div>

      <div className="upgrade">
        <button onClick={comprarQuatroPowerUp}>+50</button>
        <span>R$5.500</span>
      </div>

      <div className="upgrade">
        <button onClick={comprarCincoPowerUp}>+150</button>
        <span>R$13.500</span>
      </div>

      <div className="upgrade">
        <button onClick={comprarSeisPowerUp}>+500</button>
        <span>R$25.500</span>
      </div>

      <div className="upgrade">
        <button onClick={comprarSetePowerUp}>+1500</button>
        <span>R$50.000</span>
      </div>

      <div className="upgrade">
        <button onClick={comprarOitoPowerUp}>+3500</button>
        <span>R$150.000</span>
      </div>

      <div className="upgrade">
        <button onClick={comprarNovePowerUp}>+8500</button>
        <span>R$500.000</span>
      </div>

      <div className="upgrade">
        <button onClick={comprarDezPowerUp}>+15500</button>
        <span>R$1.000.000</span>
      </div>

      <div className="upgrade">
        <button onClick={comprarOnzePowerUp}>+35000</button>
        <span>R$2.500.000</span>
      </div>

      <button onClick = {renascer} className="btn-renascer upgrade-renascer"> 
        <span className="renascer-titulo">Renascer</span>
        <span className="renascer-info" >R$9.999.999</span>
      </button>
    </div>
  </div>
</div>
    )

}