// Problème 1 : Somme des éléments distincts

let ensemble1 = [3, 1, 7, 9];
let ensemble2 = [2, 4, 1, 9, 3];

let somme = 0;

// Comparer chaque élément du premier ensemble avec le deuxième
for (let i = 0; i < ensemble1.length; i++) {
    let trouve = false;

    for (let j = 0; j < ensemble2.length; j++) {
        if (ensemble1[i] === ensemble2[j]) {
            trouve = true;
            break;
        }
    }

    if (!trouve) {
        somme += ensemble1[i];
    }
}

// Faire l'inverse pour le deuxième ensemble
for (let i = 0; i < ensemble2.length; i++) {
    let trouve = false;

    for (let j = 0; j < ensemble1.length; j++) {
        if (ensemble2[i] === ensemble1[j]) {
            trouve = true;
            break;
        }
    }

    if (!trouve) {
        somme += ensemble2[i];
    }
}

console.log("La somme des éléments distincts est :", somme);