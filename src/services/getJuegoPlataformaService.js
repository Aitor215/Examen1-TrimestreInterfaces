import { juegos } from "../../public/data/info.js";
export function getJuego(id){
    const game=juegos.filter(e => e.id ===id)
    return new Promise((resolve, reject) =>{
        setTimeout(() => {
            if(game){
                resolve(game)
            }else{
                reject("El juego con la id"+id+"no existe")
            }
        }, 1000);
    })
}