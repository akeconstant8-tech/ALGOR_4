// Déclaration des tableaux
let tab1 = [3, 1, 7, 9];
let tab2 = [2, 4, 1, 9, 3];

let somme = 0; 

// Éléments de tab1 absents de tab2
for (let i = 0; i < tab1.length; i++) {
    let trouve = false;

    for (let j = 0; j < tab2.length; j++) {
        if (tab1[i] === tab2[j]) {
            trouve = true;
            break;
        }
    }
     if (!trouve) {
        somme += tab1[i];
    }
}

// Éléments de tab2 absents de tab1
for (let i = 0; i < tab2.length; i++) {
    let trouve = false;

    for (let j = 0; j < tab1.length; j++) {
        if (tab2[i] === tab1[j]) {
            trouve = true;
            break;
        }
    }

    if (!trouve) {
        somme += tab2[i];
    }
}

console.log("La somme des éléments distincts est :", somme);