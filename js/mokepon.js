const sectionSeleccionarAtaque = document.getElementById('seleccionar-ataque')
const sectionReiniciar = document.getElementById('reiniciar')
const botonMascotaJugador = document.getElementById('boton-mascota')
const botonFuego = document.getElementById('boton-fuego')
const botonAgua = document.getElementById('boton-agua')
const botonTierra = document.getElementById('boton-tierra')
sectionReiniciar.style.display = 'none'
const botonReiniciar = document.getElementById('boton-reiniciar')

const sectionSeleccionarMascota = document.getElementById('seleccionar-mascota')
const inputHipodoge = document.getElementById('hipodoge')
const inputCapipepo = document.getElementById('capipepo')
const inputRetigueya = document.getElementById('retigueya')
const inputLangostelves = document.getElementById('langostelvis')
const inputTucapalma = document.getElementById('tucapalma')
const inputPydos = document.getElementById('pydos')
const spanMascotaJugador = document.getElementById('mascota-jugador')

const spanMascotaEnemigo = document.getElementById ('mascota-enemigo')

const spanVidasJugador = document.getElementById('vidas-jugador')
const spanVidasEnemigo = document.getElementById('vidas-enemigo')

const sectionMensajes = document.getElementById('resultado')
const ataqueDelJugador = document.getElementById('ataques-del-jugador')
const ataqueDelEnemigo = document.getElementById('ataques-del-enemigo')

let ataqueJugador
let ataqueEnemigo
let vidasJugador = 3
let vidasEnemigo = 3

class Mokepon {
  constructor(nombre, foto, vida) {
    this.nombre = nombre
    this.foto = foto
    this.vida = vida
  }
}

let hipodoge = new Mokepon('Hipodoge', './assets/hipodoge.png', 5)

let capipepo = new Mokepon('Capipepo', './assets/capipepo.png', 5)

let ratigueya = new Mokepon('Ratigueya', './assets/retigueya.png', 5)

let langostelvis = new Mokepon('Langostelvis', './assets/langostelvis.png', 5)

let tucapalma = new Mokepon('Tucapalma', './assets/tucapalma.png', 5)

let pydos = new Mokepon('Pydos', './assets/pydos.png', 5)

function iniciarJuego() {

    sectionSeleccionarAtaque.style.display = 'none'


    botonMascotaJugador.addEventListener('click', seleccionarMascotaJugador)
    botonFuego.addEventListener('click', ataqueFuego)

    botonAgua.addEventListener('click', ataqueAgua)
    botonTierra.addEventListener('click', ataqueTierra)


    botonReiniciar.addEventListener('click', reiniciarJuego)
}

function seleccionarMascotaJugador() {

  sectionSeleccionarMascota.style.display = 'none'

  sectionSeleccionarAtaque.style.display = 'flex'

    if(inputHipodoge.checked) {
      spanMascotaJugador.innerHTML = 'Hipodoge'
    } else if (inputCapipepo.checked) {
      spanMascotaJugador.innerHTML = 'Capipepo'
    } else if (inputRetigueya.checked) {
      spanMascotaJugador.innerHTML = 'Retigueya'
    } else if (inputLangostelves.checked){
      spanMascotaJugador.innerHTML = 'Langostelvis'
    } else if (inputTucapalma.checked) {
      spanMascotaJugador.innerHTML = 'Tucapalma'
    } else if (inputPydos.checked){
      spanMascotaJugador.innerHTML = 'Pydos'
    } else {
      alert('Selecciona una mascota')
    }

    seleccionarMascotaEnemigo()
}

function seleccionarMascotaEnemigo() {
  let mascotaAleatoria = aleatorio(1,6)

  if (mascotaAleatoria == 1) {
    //Hipodoge
    spanMascotaEnemigo.innerHTML = 'Hipodoge'
  } else if (mascotaAleatoria == 2) {
    //Capipepo
    spanMascotaEnemigo.innerHTML = 'Capipepo'
  } else if (mascotaAleatoria == 3) {
    //Retigueya
    spanMascotaEnemigo.innerHTML = 'Retigueya'
  } else if (mascotaAleatoria == 4) {
    //Langostelvis
    spanMascotaEnemigo.innerHTML = 'Langostelvis'
  } else if (mascotaAleatoria == 5) {
    //Tucapalma
    spanMascotaEnemigo.innerHTML = 'Tucapalma'
  } else {
    //Pydos
    spanMascotaEnemigo.innerHTML = 'Pydos'
  }

}

function ataqueFuego() {
  ataqueJugador = 'FUEGO'
  ataqueAleatorioEnemigo()
}

function ataqueAgua() {
  ataqueJugador = 'AGUA'
  ataqueAleatorioEnemigo()
}

function ataqueTierra() {
  ataqueJugador = 'TIERRA'
  ataqueAleatorioEnemigo()
}

function ataqueAleatorioEnemigo() {
  let ataqueAleatorio = aleatorio (1, 3)

  if(ataqueAleatorio == 1) {
    ataqueEnemigo = 'FUEGO'
  } else if (ataqueAleatorio == 2) {
    ataqueEnemigo = 'AGUA'
  } else {
    ataqueEnemigo = 'TIERRA'
  }

  combate()
}

function combate() {

   if(ataqueEnemigo == ataqueJugador) {
      crearMensaje("EMPATE")
    } else if(ataqueJugador == 'FUEGO' && ataqueEnemigo == 'TIERRA') {
      crearMensaje("GANASTE")
      vidasEnemigo --
      spanVidasEnemigo.innerHTML = vidasEnemigo
    } else if (ataqueJugador == 'AGUA' && ataqueEnemigo== 'FUEGO') {
      crearMensaje("GANASTE")
      vidasEnemigo --
      spanVidasEnemigo.innerHTML = vidasEnemigo
    } else if (ataqueJugador == 'TIERRA' && ataqueEnemigo == 'AGUA') {
      crearMensaje("GANASTE")
      vidasEnemigo --
      spanVidasEnemigo.innerHTML = vidasEnemigo
    }  else {
      crearMensaje("PERDISTE")
      vidasJugador --
      spanVidasJugador.innerHTML = vidasJugador
    }

    revisarVidas()
}

function revisarVidas() {
  if(vidasEnemigo == 0) {
    crearMensajeFinal("FELICTACIONES! Ganaste 🥳🥳")
  } else if (vidasJugador == 0){
    crearMensajeFinal('Lo siento, perdiste 😔')
  }
}

function crearMensaje(resultado) {

  let nuevoAtaqueDelJugador = document.createElement('p')
  let nuevoAtaqueDelEnemigo= document.createElement('p')

  sectionMensajes.innerHTML = resultado
  nuevoAtaqueDelJugador.innerHTML = ataqueJugador
  nuevoAtaqueDelEnemigo.innerHTML = ataqueEnemigo

  ataqueDelJugador.appendChild(nuevoAtaqueDelJugador)
  ataqueDelEnemigo.appendChild(nuevoAtaqueDelEnemigo)

}

function crearMensajeFinal(resultadoFinal) {
  let sectionMensajes = document.getElementById('resultado')

  sectionMensajes.innerHTML = resultadoFinal

  botonFuego.disabled = true
  botonAgua.disabled = true
  botonTierra.disabled = true

  sectionReiniciar.style.display = 'block'

}


function aleatorio(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min)
}

function reiniciarJuego() {
  location.reload()
}

window.addEventListener('load', iniciarJuego)
