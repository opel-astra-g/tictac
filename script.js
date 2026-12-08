const gridBody = document.getElementById("grid-body")
const jelenlegiJatekosSpan = document.getElementById("jelenlegiJatekos")
let jelenlegiJatekos = "x"

let oszlopSzam = document.getElementById("szelesseg").value
let sorSzam = document.getElementById("magassag").value
let kockak = ""
document.documentElement.style.setProperty('--oszlopSzam', oszlopSzam);

rajz()
logika()

document.getElementById("ujJatek").addEventListener("click", function(){
    oszlopSzam = document.getElementById("szelesseg").value
    sorSzam = document.getElementById("magassag").value
    rajz()
    logika()
})

function rajz() {
    let mezok = ""
    for (let i = 0; i < oszlopSzam; i++) {
        for (let o = 0; o < sorSzam; o++) {
            mezok += '<div></div>';
        }
    }

    document.documentElement.style.setProperty('--oszlopSzam', oszlopSzam);
    gridBody.innerHTML = mezok

    kockak = document.querySelectorAll("#grid-body div")
}

function logika() {
    for (let i = 0; i < kockak.length; i++) {
        kockak[i].addEventListener("click", function(){
            if (kockak[i].textContent == "") { 
                if (jelenlegiJatekos == "x") {
                    kockak[i].textContent = "x";
                    jelenlegiJatekos = "o";

                } else if (jelenlegiJatekos == "o") {
                    kockak[i].textContent = "o";
                    jelenlegiJatekos = "x";
                }
            }
            jelenlegiJatekosSpan.textContent = jelenlegiJatekos;
            jatekVegeCsekk()
        })
    }
}

/*
function jatekVegeCsekk() {
    console.log("Oszlopszám: " + oszlopSzam + ", Sorszám: " + sorSzam)

    let sor = "";
    for (let i = 0; i < oszlopSzam; i++) {

        sor += kockak[i].textContent;
        sor += kockak[i+].textContent;


    }
    console.log(sor)
}
*/