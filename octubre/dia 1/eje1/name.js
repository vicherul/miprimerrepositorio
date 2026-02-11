function aleatorio(minimo, maximo){
    return Math.floor(Math.random() * ((maximo + 1) - minimo) + minimo);
}

console.log(aleatorio(50, 500));    