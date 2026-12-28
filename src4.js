var gewonnen = false;
var aktuellerSpieler = "O";
var menschSpieler = "O";
var kiSpieler = "X";
var kiDenkt = false;
var spielNummer = 0;
var partieGezählt = false;

var statistik = {
    spiele: 0,
    siege: 0,
    niederlagen: 0,
    unentschieden: 0
};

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
                "Spieler " + aktuellerSpieler + " hat gewonnen!";

            partieBeenden(aktuellerSpieler);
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

        partieBeenden("unentschieden");
        return true;
    }

    return false;
}

function partieBeenden(ergebnis) {
    if (partieGezählt) return;
    partieGezählt = true;

    if (document.getElementById("modus").value !== "ki") {
        return;
    }

    statistik.spiele++;

    if (ergebnis === menschSpieler) {
        statistik.siege++;
    } else if (ergebnis === kiSpieler) {
        statistik.niederlagen++;
    } else {
        statistik.unentschieden++;
    }

    aktualisiereStatistik();
}

function aktualisiereStatistik() {
    document.getElementById("spiele").innerText =
        statistik.spiele;

    document.getElementById("siege").innerText =
        statistik.siege;

    document.getElementById("niederlagen").innerText =
        statistik.niederlagen;

    document.getElementById("unentschieden").innerText =
        statistik.unentschieden;

    var quote = statistik.spiele > 0
        ? Math.round(statistik.siege / statistik.spiele * 100)
        : 0;

    document.getElementById("quote").innerText = quote + " %";

    var faehigkeit = "Anfänger 🌱";
    var fortschritt = "Spiele deine erste Partie gegen die KI!";

    if (statistik.spiele >= 1) {
        fortschritt = "Weiter üben und besser werden!";
    }

    if (statistik.spiele >= 5 && quote >= 30) {
        faehigkeit = "Fortgeschritten 🎯";
        fortschritt = "Du machst gute Fortschritte!";
    }

    if (statistik.spiele >= 10 && quote >= 50) {
        faehigkeit = "Profi ⭐";
        fortschritt = "Du gewinnst schon viele Partien!";
    }

    if (statistik.spiele >= 20 && quote >= 70) {
        faehigkeit = "Meister 🏆";
        fortschritt = "Du hast eine starke Gewinnquote!";
    }

    document.getElementById("faehigkeit").innerText = faehigkeit;
    document.getElementById("fortschritt").innerText = fortschritt;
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

    var feld = findeBestenZug();

    if (feld === null) {
        kiDenkt = false;
        return;
    }

    feld.innerText = kiSpieler;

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
        if (brett[id] === "") return false;
    }

    return true;
}

function minimax(brett, tiefe, kiAmZug) {
    var sieger = gewinner(brett);

    if (sieger === kiSpieler) return 10 - tiefe;
    if (sieger === menschSpieler) return tiefe - 10;
    if (istVoll(brett)) return 0;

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
    }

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

function findeBestenZug() {
    var brett = leseSpielfeld();
    var schwierigkeit =
        document.getElementById("schwierigkeit").value;

    var felder = [];

    for (var id in brett) {
        if (brett[id] === "") {
            felder.push(id);
        }
    }

    if (felder.length === 0) return null;

    if (schwierigkeit === "leicht") {
        return document.getElementById(
            felder[Math.floor(Math.random() * felder.length)]
        );
    }

    if (schwierigkeit === "mittel") {
        for (var i = 0; i < felder.length; i++) {
            brett[felder[i]] = kiSpieler;

            if (gewinner(brett) === kiSpieler) {
                brett[felder[i]] = "";
                return document.getElementById(felder[i]);
            }

            brett[felder[i]] = "";
        }

        for (var i = 0; i < felder.length; i++) {
            brett[felder[i]] = menschSpieler;

            if (gewinner(brett) === menschSpieler) {
                brett[felder[i]] = "";
                return document.getElementById(felder[i]);
            }

            brett[felder[i]] = "";
        }

        if (brett["1_1"] === "") {
            return document.getElementById("1_1");
        }

        var ecken = ["0_0", "2_0", "0_2", "2_2"].filter(
            function (id) {
                return brett[id] === "";
            }
        );

        if (ecken.length > 0) {
            return document.getElementById(
                ecken[Math.floor(Math.random() * ecken.length)]
            );
        }

        return document.getElementById(
            felder[Math.floor(Math.random() * felder.length)]
        );
    }

    var besterZug = null;
    var besterWert = -Infinity;

    for (var i = 0; i < felder.length; i++) {
        brett[felder[i]] = kiSpieler;

        var wert = minimax(brett, 0, false);

        brett[felder[i]] = "";

        if (wert > besterWert) {
            besterWert = wert;
            besterZug = felder[i];
        }
    }

    return document.getElementById(besterZug);
}

function neustart() {
    spielNummer++;
    gewonnen = false;
    kiDenkt = false;
    partieGezählt = false;
    aktuellerSpieler = menschSpieler;

    for (var x = 0; x < 3; x++) {
        for (var y = 0; y < 3; y++) {
            document.getElementById(x + "_" + y).innerText = "";
        }
    }

    aktualisiereStatus();
}

aktualisiereStatistik();
aktualisiereStatus();