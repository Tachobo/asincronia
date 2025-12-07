let base = 5;

function multiplica(base, multiplicador) {
    return new Promise ((resolver, reject) => {
        const item = ` ${base} x ${multiplicador} = ${base * multiplicador}` 
        console.log(item);
        if (multiplicador == 10){
            reject ("Finalizamos")
        }else {
            resolver(multiplicador +1);
        }
    });
}
multiplica(base, 1)
    .then((respuesta)=>{
        return multiplica (base, respuesta)
    })
    .then((respuesta)=>{
        return multiplica (base, respuesta)
    })
    .then((respuesta)=>{
        return multiplica (base, respuesta)
    })
    .then((respuesta)=>{
        return multiplica (base, respuesta)
    })
    .then((respuesta)=>{
        return multiplica (base, respuesta)
    })
    .then((respuesta)=>{
        return multiplica (base, respuesta)
    })
    .then((respuesta)=>{
        return multiplica (base, respuesta)
    })
    .then((respuesta)=>{
        return multiplica (base, respuesta)
    })
    .then((respuesta)=>{
        return multiplica (base, respuesta)
    })
    .then((respuesta)=>{
        return multiplica (base, respuesta)
    })
    .catch((r)=> console.log(`\n ${r}`))