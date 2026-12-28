var gewonnen = false;
var aktuellerSpieler = "O";
var kiSpieler = "X";
var menschSpieler = "O";
var kiDenkt = false;
var spielNummer = 0;

var kombinationen = [
    ["0_0", "1_0", "2_0"],
    ["0_1", "1_1", "2_1"],
    ["0_2", "1_2", "2_2"],
    ["0_0", "0_1", "0_2"],
    ["1_0", "1_1", "1_2"],
    ["2_0", "2_1", "2_2"],
    ["0_0", "1_1", "2_2"],
    ["2_0", "1_1", "0_2"]
];

function setze(kästchen) {
    if (kästchen.innerText !== "" || gewonnen || kiDenkt) {
        return;
    }

    if (
        document.getElementById("modus").value === "ki" &&
        aktuellerSpieler === kiSpieler
    ) {
        return;
    }

    kästchen.innerText = aktuellerSpieler;

    if (prüfeSpielfeld()) {
        return;
    }

    if (document.getElementById("modus").value === "ki") {
        aktuellerSpieler = kiSpieler;
        kiDenkt = true;
        aktualisiereStatus();

        var nummer = spielNummer;

        setTimeout(function () {
            if (nummer === spielNummer && !gewonnen) {
                kiZug();
            }
        }, 400);
    } else {
        aktuellerSpieler =
            aktuellerSpieler === "O" ? "X" : "O";

        aktualisiereStatus();
    }
}

function prüfeGewonnen(a, b, c) {
    return a !== "" && a === b && b === c;
}

function prüfeSpielfeld() {
    for (var i = 0; i < kombinationen.length; i++) {
        var k = kombinationen[i];

        var a = document.getElementById(k[0]).innerText;
        var b = document.getElementById(k[1]).innerText;
        var c = document.getElementById(k[2]).innerText;

        if (prüfeGewonnen(a, b, c)) {
            gewonnen = true;
            kiDenkt = false;

            document.getElementById("status").innerText =
                aktuellerSpieler + " hat gewonnen!";

            return true;
        }
    }

    var voll = true;

    for (var x = 0; x < 3; x++) {
        for (var y = 0; y < 3; y++) {
            if (
                document.getElementById(x + "_" + y).innerText === ""
            ) {
                voll = false;
            }
        }
    }

    if (voll) {
        gewonnen = true;
        kiDenkt = false;

        document.getElementById("status").innerText =
            "Unentschieden!";

        return true;
    }

    return false;
}

function aktualisiereStatus() {
    if (gewonnen) return;

    if (
        document.getElementById("modus").value === "ki" &&
        aktuellerSpieler === kiSpieler
    ) {
        document.getElementById("status").innerText =
            "Die KI denkt ...";
    } else {
        document.getElementById("status").innerText =
            "Spieler " + aktuellerSpieler + " ist dran.";
    }
}

function kiZug() {
    if (gewonnen) {
        kiDenkt = false;
        return;
    }

    var bestesFeld = findeBestenZug();

    if (bestesFeld === null) {
        kiDenkt = false;
        return;
    }

    bestesFeld.innerText = kiSpieler;

    if (prüfeSpielfeld()) {
        return;
    }

    aktuellerSpieler = menschSpieler;
    kiDenkt = false;
    aktualisiereStatus();
}

function leseSpielfeld() {
    var brett = {};

    for (var x = 0; x < 3; x++) {
        for (var y = 0; y < 3; y++) {
            var id = x + "_" + y;
            brett[id] = document.getElementById(id).innerText;
        }
    }

    return brett;
}

function gewinner(brett) {
    for (var i = 0; i < kombinationen.length; i++) {
        var k = kombinationen[i];

        if (
            brett[k[0]] !== "" &&
            brett[k[0]] === brett[k[1]] &&
            brett[k[1]] === brett[k[2]]
        ) {
            return brett[k[0]];
        }
    }

    return null;
}

function istVoll(brett) {
    for (var id in brett) {
        if (brett[id] === "") {
            return false;
        }
    }

    return true;
}

function minimax(brett, tiefe, kiAmZug) {
    var sieger = gewinner(brett);

    if (sieger === kiSpieler) {
        return 10 - tiefe;
    }

    if (sieger === menschSpieler) {
        return tiefe - 10;
    }

    if (istVoll(brett)) {
        return 0;
    }

    if (kiAmZug) {
        var besterWert = -Infinity;

        for (var id in brett) {
            if (brett[id] === "") {
                brett[id] = kiSpieler;

                var wert = minimax(brett, tiefe + 1, false);

                brett[id] = "";

                if (wert > besterWert) {
                    besterWert = wert;
                }
            }
        }

        return besterWert;
    } else {
        var besterWert = Infinity;

        for (var id in brett) {
            if (brett[id] === "") {
                brett[id] = menschSpieler;

                var wert = minimax(brett, tiefe + 1, true);

                brett[id] = "";

                if (wert < besterWert) {
                    besterWert = wert;
                }
            }
        }

        return besterWert;
    }
}

function findeBestenZug() {
    var brett = leseSpielfeld();
    var besterZug = null;
    var besterWert = -Infinity;

    for (var id in brett) {
        if (brett[id] === "") {
            brett[id] = kiSpieler;

            var wert = minimax(brett, 0, false);

            brett[id] = "";

            if (wert > besterWert) {
                besterWert = wert;
                besterZug = id;
            }
        }
    }

    if (besterZug === null) {
        return null;
    }

    return document.getElementById(besterZug);
}

function neustart() {
    spielNummer++;
    gewonnen = false;
    kiDenkt = false;
    aktuellerSpieler = menschSpieler;

    for (var x = 0; x < 3; x++) {
        for (var y = 0; y < 3; y++) {
            document.getElementById(x + "_" + y).innerText = "";
        }
    }

    aktualisiereStatus();
}