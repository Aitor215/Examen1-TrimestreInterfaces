const btnId = document.getElementById("btn-id-valoracion")
const salida = document.getElementById("salida")
function getIdFromButton(){
    const input = prompt("Introduce :  ")
    const id=Number(input)
    if(Number.isNaN(id)){
        alert("No has introducido")
        return
    }
    return id
}

btnId.addEventListener("click",()=>{
    try {
        const id =getIdFromButton()
        find(id)
    } catch (error) {
        salida.textContent = error.messsage
    }
})