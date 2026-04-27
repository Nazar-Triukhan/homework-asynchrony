export default function boxStyle(){
    let count = 0
    let second = 5
    const boxPlayRef = document.querySelector('.play')
    const numRef = document.querySelector('.num')
    const timeRef = document.querySelector('.time')

    
    boxPlayRef.addEventListener('click',() => {
        count++
        numRef.textContent = count
    })


    const idSecond = setInterval(() => {
        second--
        timeRef.textContent = second

    stopInt(second,idSecond,count) 
    },1000)

}

function stopInt(s,id,count){
    if(s === -1){
        clearInterval(id)
        alert(`Ви за 5 сек набрали: ${count}`)
    }
}