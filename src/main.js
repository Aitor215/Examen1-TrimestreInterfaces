import { getJuego } from "./services/getJuego.js";
const btnId = document.getElementById("btn-id")
const salida = document.getElementById("salida")
function getIdFromButton(){
    const input = prompt("Introduce el id (1-12): ")
    const id=Number(input)
    if(Number.isNaN(id)){
        alert("No has introducido el id")
        return
    }
    return id
}
function findGameId(id) {
    getJuego(id)
        .then((games) => {
            console.log(games,'juego')
            salida.textContent =  `Juego Encontrado -ID:${games.id} -Titulo:${games.titulo} -Plataforma:${games.plataforma}`
        })
        .catch((error) => {
            salida.textContent =  error
        })
}

btnId.addEventListener("click",()=>{
    try {
        const id =getIdFromButton()
        findGameId(id)
    } catch (error) {
        salida.textContent = error.messsage
    }
})