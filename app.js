const imagenes = [
  "./imagenes/image-experiencias.webp",
  "./imagenes/images-2.jpg",
  "./imagens/images.jpp"
]

const botonSiguiente = document.querySelector('.boton-siguiente')
const botonAnterior = document.querySelector('.boton-anterior')
const imagen = document.querySelector('.imagen-carrusel')

let imagenActual = 0

botonAnterior.addEventListener('click', function() {

  imagenActual = imagenActual - 1

  if (imagenActual <= -1) {
    imagenActual = imagenes.length - 1
  }

  imagen.src = imagenes[imagenActual]

})

botonSiguiente.addEventListener('click', function() {

  imagenActual = imagenActual + 1

  if (imagenActual > imagenes.length - 1) {
    imagenActual = 0
  }

  imagen.src = imagenes[imagenActual]

})



const botonAbrirMenu = document.querySelector('.header-menu')
const headerNavegacion = document.querySelector('.header-navegacion')
const botonCerrarMenu = document.querySelector('.cerrar-menu')


botonAbrirMenu.addEventListener('click', function(){
    headerNavegacion.classList.toggle('menu')
})

botonCerrarMenu.addEventListener('click', function(){
    headerNavegacion.classList.toggle('menu')
})