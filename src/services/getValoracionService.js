import { valoraciones } from "../../public/data/info.js";
export function getValoracion(Val){
    const valoracion=valoraciones.find(e => e.id ===Val)
    return new Promise((resolve, reject) =>{
        setTimeout(() => {
            if(valoracion){
                resolve(valoracion)
            }else{
                reject("La valoracion con la plataforma "+valoracion+"no existe")
            }
        }, 900);
    })
}