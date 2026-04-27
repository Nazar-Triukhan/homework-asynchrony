export default function styleBox (){
    const boxRef = document.querySelector('.box')

let num = 110

setInterval(() => {
    boxRef.style.width = num+'px'
    boxRef.style.height = num+'px'

    num++
},100)
}