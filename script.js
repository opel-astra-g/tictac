const gridBody = document.getElementById("grid-body")
let jelenlegiJatekosSpan = document.getElementById("jelenlegiJatekos")
const statusz = document.querySelector("main p")

let jatekVege = false
let jelenlegiJatekos = "x"


ujJatek()

document.getElementById("ujJatek").addEventListener("click", ujJatek)

function ujJatek(){
    jatekVege = false
    statusz.innerHTML = 'Az <span id="jelenlegiJatekos">X</span> játékos következik!'
    jelenlegiJatekosSpan = document.getElementById("jelenlegiJatekos")
    jelenlegiJatekos = "x"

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
    if (kockak[gombIndex] == "-" && !jatekVege) {
        kockakDom[gombIndex].innerHTML = `<img src="${jelenlegiJatekos}.png" alt="${jelenlegiJatekos} jel">`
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
        let nyertes = ""

        for (let i = 0; i < szelesseg; i++) {
            sor = ""
            oszlop = ""
            for (let o = 0; o < szelesseg; o++) {
                sor += kockak[szelesseg*i + o]
                oszlop += kockak[i + szelesseg*o]
            }

            nyertes = ellenorzes(sor)
            if (nyertes) {
                jatekVege = true;
                statusz.innerHTML = `A ${nyertes} nyert!`
            }

            nyertes = ellenorzes(oszlop)
            if (nyertes) {
                jatekVege = true;
                statusz.innerHTML = `A ${nyertes} nyert!`
            }

            sorok[i] = sor
            oszlopok[i] = oszlop
        }

        let atlok = []
        let atlo = ""

        for (let i = 0; i < szelesseg*szelesseg; i += Number(szelesseg)+1) {
            atlo += kockak[i]
        }
        atlok[0] = atlo

        nyertes = ellenorzes(atlo)
        if (nyertes) {
            jatekVege = true;
            statusz.innerHTML = `A ${nyertes} nyert!`
        }


        atlo = ""
        
        for (let i = szelesseg-1; i < szelesseg*szelesseg-1; i += Number(szelesseg)-1) {
            atlo += kockak[i]
        }
        atlok[1] = atlo

        nyertes = ellenorzes(atlo)
        if (nyertes) {
            jatekVege = true;
            statusz.innerHTML = `A ${nyertes} nyert!`
        }

        let vanSzabad = false;
        for (let i = 0; i < kockak.length && !jatekVege; i++) {
            if (kockak[i] == "-") {
                vanSzabad = true;
            }
        }

        if (!vanSzabad) {
            jatekVege= true;
            statusz.innerHTML = "Döntetlen"
        }


        // console.log("Sorok:")
        // console.log(sorok)

        // console.log("Oszlopok:")
        // console.log(oszlopok)

        // console.log("Átlók:")
        // console.log(atlok)
    }
}

function ellenorzes(szoveg) {
    let firstChar = szoveg[0]
    let noWin = false

    if (firstChar !== "-") {
        for (let i = 1; i < szoveg.length  && !noWin; i++) {
            if (szoveg[i] !== firstChar) {
                noWin = true
            }
        }
        if (!noWin) {
            console.log(firstChar + " nyer")
            return firstChar
        }
    }
}