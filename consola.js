let spanSegundos = document.getElementById("spanSegundos")
let btnIniciar = document.getElementById("btnIniciar")
let btnEnviar = document.getElementById("btnEnviar")
let input = document.getElementById("input")
let h3 = document.getElementById("texto")
let sonidoTecla = new Audio("./assets/Beep.mp3")
let divConsola = document.getElementById("consola")
let spanVisitas = document.getElementById("spanVisitas")

let lista = [];
let contador = 20;
let contraseña = "4 8 15 16 23 42";
let contraseñaUsuario;
let estado;


function iniciarTemporizador() {
    let relog = setInterval(() => {
        spanSegundos.innerHTML = `${contador} SECONDS`
        contador--

        if (contador == 0) {
            clearInterval(relog)
            spanSegundos.innerHTML = `TIME OVER`
            estado = "bloqueado"
            localStorage.setItem("estado", estado)
            window.close()
        }
    }, 1000)
}

document.addEventListener("keydown", (e) => {
    let nuevaLetra = e.key;
    lista.push(nuevaLetra)
    h3.innerHTML = `>: ${lista.join("")}▊`
    contraseñaUsuario = lista.join("")

    if (e.key == "Backspace") {
        lista.pop()
        lista.pop()
        h3.innerHTML = `>: ${lista.join("")}▊`
        contraseñaUsuario = lista.join("")
    }

    if (e.key == "Enter") {
        let sonido = sonidoTecla.cloneNode();
        sonido.play();
        lista.pop()
        contraseñaUsuario = lista.join("")
        if (contraseña === contraseñaUsuario) {
            contador = 20;
            h3.innerHTML = ">: SUCCESS▊"
            lista = []
            setTimeout(() => {
                h3.innerHTML = ">: ▊"
            }, 1000)
        } else {
            h3.innerHTML = ">: ERROR▊"
            lista = []
            setTimeout(() => {
                h3.innerHTML = ">: ▊"
            }, 1000)


        }
    }
})

let visitas = localStorage.getItem("visitas")
visitas++
localStorage.setItem("visitas", visitas)
spanVisitas.innerHTML = `YOU'RE BEEN HERE ${visitas} TIMES`

if (localStorage.getItem("estado") == "bloqueado") {
    spanSegundos.innerHTML = "YOU ARE BLOCKED"
    spanVisitas.innerHTML = `YOU WERE HERE ${visitas} TIMES`
} else {
    iniciarTemporizador();
}

// Abre una nueva de 500x500 segun la URL

// document.addEventListener('click', () => {
//   window.open('https://www.youtube.com', 'nuevaVentana', 'width=600,height=400,left=200,top=200');
// });


