export default function gameInterval () {
    const inpRef = document.querySelector('.input')
    const sendBtnRef = document.querySelector('.send')

    sendBtnRef.addEventListener('click', () => {
        const seconds = Number(inpRef.value)
        if (Number.isNaN(seconds)) {
            alert('Введіть правильні дані')
            return
        }

        setTimeout(() => {
            alert('Час вийшов!')
        }, seconds * 1000)
    })
}