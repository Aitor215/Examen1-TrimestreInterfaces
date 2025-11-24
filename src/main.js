import { getJuego } from "./services/getJuego.js"
import { getValoracion } from "./services/getValoracionService.JS"
const btnId = document.getElementById("btn-id-valoracion")
const salida = document.getElementById("salida")
function getIdFromButton(){
    const input = prompt("Introduce el id (1-12):  ")
    const id=Number(input)
    if(Number.isNaN(id)){
        alert("No has introducido el id")
        return
    }
    return id
}
function findValoracionyJuegoId(id) {
    Promise.all([getJuego(id) , getValoracion(id)])
        .then(([game,val]) => {
            console.log(game,'Juego')
            console.log(val,'val')
            salida.textContent=`Juego y Valoracion: -${game.titulo}(${game.plataforma}) -Puntuacion ${val.puntuacion}/10 `
        })
        .catch((error) => {
            salida.textContent =  error
        })
}
btnId.addEventListener("click",()=>{
    try {
        const id =getIdFromButton()
        findValoracionyJuegoId(id)
    } catch (error) {
        salida.textContent = error.messsage
    }
})