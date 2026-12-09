const gridBody = document.getElementById("grid-body")
const jelenlegiJatekosSpan = document.getElementById("jelenlegiJatekos")
let jelenlegiJatekos = "x"


ujJatek()

document.getElementById("ujJatek").addEventListener("click", ujJatek)

function ujJatek(){
    let szelesseg = document.getElementById("szelesseg").value
    let kockak = gridRajz(szelesseg)
    let kockakDom = document.querySelectorAll("#grid-body div")
    
    for (let i = 0; i < kockak.length; i++) {
        kockakDom[i].addEventListener("click", () => logika(szelesseg, kockak, kockakDom, i))
    }
}

function gridRajz(szelesseg) {
    let mezok = ""
    let kockak = []

    for (let i = 0; i < szelesseg*szelesseg; i++) {
        mezok += '<div></div>';
        kockak[i] = "-"
    }

    document.documentElement.style.setProperty('--oszlopSzam', szelesseg);
    gridBody.innerHTML = mezok

    return kockak;
}

function logika(szelesseg, kockak, kockakDom, gombIndex) {
    if (kockak[gombIndex] == "-") {
        kockakDom[gombIndex].textContent = jelenlegiJatekos
        kockak[gombIndex] = jelenlegiJatekos

        if (jelenlegiJatekos == "x") {
            jelenlegiJatekos = "o"
        } else {
            jelenlegiJatekos = "x"
        }
        jelenlegiJatekosSpan.textContent = jelenlegiJatekos
        
        

        let sorok = []
        let oszlopok = []
        let sor = ""
        let oszlop = ""

        for (let i = 0; i < szelesseg; i++) {
            sor = ""
            oszlop = ""
            for (let o = 0; o < szelesseg; o++) {
                sor += kockak[szelesseg*i + o]
                oszlop += kockak[i + szelesseg*o]
            }
            sorok[i] = sor
            oszlopok[i] = oszlop
        }

        console.log("Sorok:")
        console.log(sorok)

        let firstChar = sor[0]
        let noWin = false

        if (firstChar !== "-") {
            for (let i = 1; i < sor.length  && !noWin; i++) {
                if (sor[i] !== firstChar) {
                    noWin = true
                }
            }
            if (!noWin) {
                console.log(sor[0] + " nyer")
            }
        }


        console.log("Oszlopok:")
        console.log(oszlopok)
    }
}