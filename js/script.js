function mostra(){
    let icon = document.getElementById("istr");
    let para = document.getElementById("testo-istruzioni");

    icon.classList.toggle("bi-arrow-right-circle");
    icon.classList.toggle("bi-arrow-down-circle-fill");

    para.classList.toggle("d-none");
}

let numero;
let tentativi = 7;
let numeri = [];

function gioca(){
    let pulsante = document.getElementById("pulsante");
    let gioco = document.getElementById("game");

    numero = Math.floor(Math.random() * 101);

    pulsante.disabled = true;

    gioco.classList.toggle("d-none");
}

function check(){
    let num = parseInt(document.getElementById("input").value);
    let sugg = document.getElementById("suggerimento");
    let lista = document.getElementById("numeri-inseriti");
    let tent = document.getElementById("tentativi");
    let risultato = document.getElementById("risultato");
    let gioco = document.getElementById("game");

    if (num >= 0 && num <= 100){

        numeri.push(num);
        lista.innerHTML = numeri.join(" - ") + " - ";

        if (num == numero){
            risultato.innerHTML = "YOU WIN";
            gioco.classList.remove("bg-light");
            gioco.classList.add("bg-success");
            
        } else if (num < numero){
            sugg.innerHTML = "il numero che cerchi è più grande";
            tentativi = tentativi - 1;
            tent.innerHTML = tentativi;
        } else {
            sugg.innerHTML = "il numero che cerchi è più piccolo";
            tentativi = tentativi - 1;
            tent.innerHTML = tentativi;
        }

        if (tentativi == 0 && num != numero){
            risultato.innerHTML = "YOU LOSE - il numero era " + numero;
            gioco.classList.remove("bg-light");
            gioco.classList.add("bg-danger");
        }

    } else {
        alert("Numero non valido! Inserisci un numero tra 0 e 100 compreso.");
    }
}