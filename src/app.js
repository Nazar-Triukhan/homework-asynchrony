import messInterval from "./tasks/task1";
import styleBox from "./tasks/task2";
import boxStyle from "./tasks/task3";
import gameInterval from "./tasks/task4";

const task1 = document.querySelector('.task1')
const task2 = document.querySelector('.task2')
const task3 = document.querySelector('.task3')
const task4 = document.querySelector('.task4')

task1.addEventListener('click',() => {
messInterval()
})
task2.addEventListener('click',() => {
styleBox()
})
task3.addEventListener('click',() => {
boxStyle()
})
task4.addEventListener('click',() => {
gameInterval()
})



