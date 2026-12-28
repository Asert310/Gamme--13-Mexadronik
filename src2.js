alert("Mach dich bereit");

var gewonnen = false;
var aktuellerSpieler = "O";

function setze(kästchen) {
    if (kästchen.innerText != "" || gewonnen) return;

    kästchen.innerText = aktuellerSpieler;

    prüfeSpielfeld();

    if (!gewonnen) {
        aktuellerSpieler = aktuellerSpieler == "O" ? "X" : "O";
    }
}

function prüfeSpielfeld() {
    for (var i = 0; i <= 2; i++) {
        prüfeGewonnen(
            document.getElementById(i + "_0").innerText,
            document.getElementById(i + "_1").innerText,
            document.getElementById(i + "_2").innerText
        );

        prüfeGewonnen(
            document.getElementById("0_" + i).innerText,
            document.getElementById("1_" + i).innerText,
            document.getElementById("2_" + i).innerText
        );
    }

    prüfeGewonnen(
        document.getElementById("0_0").innerText,
        document.getElementById("1_1").innerText,
        document.getElementById("2_2").innerText
    );

    prüfeGewonnen(
        document.getElementById("2_0").innerText,
        document.getElementById("1_1").innerText,
        document.getElementById("0_2").innerText
    );
}

function prüfeGewonnen(erstes, zweites, drittes) {
    if (
        erstes !== "" &&
        erstes === zweites &&
        zweites === drittes
    ) {
        gewonnen = true;
        alert(erstes + " hat gewonnen!");
    }
}