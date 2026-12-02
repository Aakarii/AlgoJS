// Exercice d’algorithmie : rendu de la semaine

// Shifumi 

// Role : choisir aléatoirement entre pierre feuille et ciseaux pour l'ordinateur
// Paramètre : aucun
// Retour : aucun

function choixOrdinateur() {
    let choix = ["pierre", "feuille", "ciseaux"]
    let hasard = Math.random()

    if (hasard < 0.33) {
        return choix[0]
    }
    else if (hasard < 0.66) {
        return choix[1]
    }
    else {
        return choix[2]
    }
}


// Role : faire jouer le joueur au Shifumi contre l'ordinateur en 3 manches, calculer les scores et afficher le vainqueur à la fin
// Paramètre : aucun
// Retour : aucun


function lancerShifumi() {
    let choix = ["pierre", "feuille", "ciseaux"]
    let scoreJoueur = 0
    let scoreOrdi = 0

    for (let i = 0; i < choix.length; i++) {
        let reponseJoueur = prompt("Choisissez entre pierre, feuille, ciseaux")
        let reponseOrdi = choixOrdinateur()

        alert(`Le choix de l'ordinateur est : ${reponseOrdi}`)

        if (reponseJoueur === reponseOrdi) {
            alert("Egalité sur cette manche !")
        }
        else if (reponseJoueur === "pierre" && reponseOrdi === "ciseaux") {
            scoreJoueur++
            alert(`Vous gagnez cette manche ! Votre score ${scoreJoueur}`)
        }
        else if (reponseJoueur === "feuille" && reponseOrdi === "pierre") {
            scoreJoueur++
            alert(`Vous gagnez cette manche ! Votre score ${scoreJoueur}`)
        }
        else if (reponseJoueur === "ciseaux" && reponseOrdi === "feuille") {
            scoreJoueur++
            alert(`Vous gagnez cette manche ! Votre score ${scoreJoueur}`)
        }
        else {
            scoreOrdi++
            alert(`L'ordinateur gagne cette manche ! Son score : ${scoreOrdi}`)
        }
    }

    if (scoreJoueur > scoreOrdi ) {
        alert(`Félicitations ! Vous avez gagné la partie ${scoreJoueur} à ${scoreOrdi} !`)
    }
    else if (scoreJoueur < scoreOrdi ) {
        alert(`L'ordinateur à gagner la partie ${scoreJoueur} à ${scoreOrdi} !`)
    }
    else {
        alert(`Match nul ${scoreJoueur} partout ! Félicitations à tous les deux !`)
    }
}