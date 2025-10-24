// Dom

const x = document.querySelector('#x')
const btNey = document.querySelector('#btNey')
const btCris = document.querySelector('#btCris')
const btMessi = document.querySelector('#btMessi')
const btRomario = document.querySelector('#Romario')
const btBebeto = document.querySelector('#Bebeto')

// evento

btNey.addEventListener('click',ney)
btCris.addEventListener('click',cris)
btMessi.addEventListener('click',messi)
btRomario.addEventListener('click',romario)
btBebeto.addEventListener('click',bebeto)

// funcoes

function ney(){
    x.src='image/Ney.webp'
}
function cris(){
    x.src='image/Cris.avif'    
}
function messi(){
    x.src='image/Messi.webp'
}
function romario(){
    x.src='image/Romario.webp'
}
function bebeto(){
    x.src='image/Bebeto.webp'
}


