// Exercice d’algorithmie : rendu de la semaine

// C’est plus, c’est moins 

// Role : générer un nombre aléatoire entre 1 et 20
// Paramètre : aucun
// Retour : le nombre aléatoire choisi par l'ordinateur 

function NbAleatoire () {
    let nombres = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]
    let hasard = Math.random()

    for (let i = 0; i < nombres.length; i++){
        if (hasard < (i + 1) * 0.05) {
            return nombres[i]
        }
    }
}


// Role : faire deviner un nombre entre 1 et 20 au joueur en 5 essais maximum et afficher s'il a gagné ou perdu
// Paramètre : aucun
// Retour : aucun

function plusOuMoins() {
    let nombresMystere = NbAleatoire()

    for (let i = 1; i <= 5; i++){
        let proposition = prompt(`Essai ${i}/5 : Devinez le nombre entre 1 et 20`)

        if (proposition == nombresMystere) {
            alert(`Bravo ! Vous avez trouvé le nombre ${nombresMystere} en ${i} essai(s)!`)

        }
        else if (proposition < nombresMystere) {
            alert("C'est plus !")
        }
        else {
            alert("C'est moins !")

        }
    }

    alert(`Perdu ! vous avez utilisé vos 5 essais. Le nombre était ${nombresMystere}`)

}

