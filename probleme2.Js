// Procédure dot_product
function dot_product(v1, v2, ps) {
    ps.value = 0;

    for (let i = 0; i < v1.length; i++) {
        ps.value += v1[i] * v2[i];
    }
}

// Exemple de vecteurs
let v1 = [1, 2];
let v2 = [2, -1];

let ps = { value: 0 };

dot_product(v1, v2, ps);

console.log("Produit scalaire :", ps.value);

if (ps.value === 0) {
    console.log("Les vecteurs sont orthogonaux");
} else {
    console.log("Les vecteurs ne sont pas orthogonaux");
}