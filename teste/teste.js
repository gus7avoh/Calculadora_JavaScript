let coordenadas = []; 

for (let x = 0; x < 15; x++) {
    coordenadas[x] = []; 

    for (let y = 0; y < 15; y++) {
        coordenadas[x][y] = "0 "; 
    }
}

coordenadas[2][3] = "X ";

for (let x = 0; x < 15; x++) {
    console.log(coordenadas[x].join(' ')); 
}


/*
posso ter uma posicao inicial x e com o click do teclado ir adicionando mais valores cada nova
 posicao deve ser adicionada deve ser adicionad aa um arrya que vai guardar as posicoes
 
 posso adicionar um timin qeu vai removendo os elementos das posicoes antigas da lista a cada ciclo
 */