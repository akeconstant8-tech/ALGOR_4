// Problème 2 : Produit scalaire et orthogonalité

// Procédure : résultat retourné par paramètre
function dot_product_procedure(v1, v2, ps) {
    ps.value = 0;

    for (let i = 0; i < v1.length; i++) {
        ps.value += v1[i] * v2[i];
    }
}

// Fonction : résultat retourné directement
function dot_product_function(v1, v2) {
    let ps = 0;

    for (let i = 0; i < v1.length; i++) {
        ps += v1[i] * v2[i];
    }

    return ps;
}

// n couples de vecteurs
let couples = [
    [[1, 2], [2, -1]],
    [[1, 3], [2, 4]],
    [[3, 1], [1, -3]]
];

// Boucle externe : parcours des couples
for (let i = 0; i < couples.length; i++) {

    let v1 = couples[i][0];
    let v2 = couples[i][1];

    // Utilisation de la procédure
    let ps = { value: 0 };
    dot_product_procedure(v1, v2, ps);

    console.log("Couple", i + 1);
    console.log("Produit scalaire =", ps.value);

    if (ps.value === 0) {
        console.log("Les vecteurs sont orthogonaux");
    } else {
        console.log("Les vecteurs ne sont pas orthogonaux");
    }

    // Exemple de boucle imbriquée
    for (let j = 0; j < v1.length; j++) {
        console.log(
            "v1[" + j + "] * v2[" + j + "] =",
            v1[j] * v2[j]
        );
    }

    console.log("-------------------");
}