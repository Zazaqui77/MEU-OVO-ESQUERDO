//DOM

const x = document.querySelector('#x')
const btfifa = document.querySelector('#btfifa')
const btgtav = document.querySelector('#gtav')
const btgodofwar = document.querySelector('#goodofwar')
const btnfs = document.querySelector('#btnfs')
const btmk = document.querySelector('#btmk')

//EVENTO

btFifa.addEventListener('click',fifa18)
btGtav.addEventListener('click',gtav)
btGodofwar.addEventListener('click',goodofwar)
btNfs.addEventListener('click',nfs)
btMk.addEventListener('click',mk)


// funções

function fifa18(){
    x.src='img/fifa_18.jpg'
}
function gtav(){
    x.src='img/gta_v.webp'
}
function goodofwar(){
    x.src='img/God_Of_War_1.jpg'
}
function nfs(){
    x.src='img/need-for-speed-most-wanted-video.jpg'
}
function mk(){
    x.src='img/mk.jpg'
}


