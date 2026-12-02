// Exercice d’algorithmie : rendu de la semaine

// QUIZ 

// Role : poser des questions au joueur, calculer son score et l'afficher à la fin
// Paramètre : aucun
// Retour : aucun

function lancerQuiz() {
    let questions = [
        "Dans Final Fantasy XV, quel est le prénom du prince et personnage principal ?",
        "Dans League of Legends, comment s'appelle le monstre violet géant de la rivière ?",
        "Dans The Legend of Zelda, quel est le nom de la princesse du royaume d'Hyrule ?",
        "Dans Detroit: Become Human, quel est le prénom de l'androïde enquêteur envoyé par CyberLife ?",
        "Dans Resident Evil, comment s'appelle la société pharmaceutique responsable du virus T ?",
        "Dans Mortal Kombat, quel ninja jaune crie 'Get over here!' avec son harpon ?"
    ]

    let reponses = [
        ["noctis","Noctis","noctis lucis caelum"],
        ["nashor","Nashor","baron nashor","Baron nashor"],
        ["zelda", "princesse zelda","Zelda"],
        ["connor","Connor"],
        ["umbrella","umbrella corporation","Umbrella"],
        ["scorpion","Scorpion"]
    ]


    let score = 0

    for (let i=0; i < questions.length; i++) {
        let reponseJoueur = prompt(questions[i])

        if (reponseJoueur === reponses[i][0] || reponseJoueur === reponses[i][1]) {
            alert("Bonne réponse !")
            score ++
        } else {
            alert("Faux !")
    }
}

    if (score >= 4) {
        alert(`Felicitation ton score est de ${score} / ${questions.length}`)
    }
    else if (score >= 2) {
        alert(`Pas mal ! Ton score final est de ${score} / ${questions.length}`)
    }
    else {
        alert(`Dommage, réessaie ! Ton score final est de ${score} / ${questions.length}`)
    }


}
