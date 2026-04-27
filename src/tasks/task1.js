
export default function messInterval() {

const messRef = document.querySelector('.mess')
let count = 0

const idMess = setInterval(() => {
    stop()
    count++
    messRef.textContent = count
    alert('hello')
    
},2000)

function stop() {
if(count === 4){
    clearInterval(idMess)
}

}

}