
const numbers = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
const operators = {
    '+': (a, b) => a + b,
    '-': (a, b) => a - b,
    '/': (a, b) => a / b,
    'x': (a, b) => a * b
}
let result = '|'
let operator
let memory = []
let a = 0
let b = 0
let operation
let firstEntry = true;
let operatorSelected = false;


const result_screen = document.getElementById('result');

const number_buttons = document.getElementById('number-buttons');
const operators_buttons = document.getElementById('operators-buttons');


function reset() {
    memory = [];
    firstEntry = true;
    operatorSelected = false;
    result = '|'
    result_screen.innerHTML = result
    result_screen.classList.add('blink')
    a = 0
    b = 0
    operation = ''
}

function correct() {
    memory.pop()
    result = memory.join('') 
    result_screen.innerHTML = result
    if (memory.length==0){
         result_screen.innerHTML = '|'
         result_screen.classList.add('blink')
    }
}


function operator_store(value) {
    if (firstEntry) {
        a = Number(result)
        memory = []
        operator = value;   
        firstEntry = false;
        result_screen.classList.add('blink')
        operatorSelected = true
    }

}

function numbers_store(value) {
    if (firstEntry) {
        memory.push(value)
        result = memory.join('');
        result_screen.innerHTML = result
        result_screen.classList.remove('blink')

    }

    if (!firstEntry) {
        result_screen.classList.remove('blink')
        memory.push(value)
        result = memory.join('');
        result_screen.innerHTML = result
        b = Number(result)
    }
    return
}

function calculate() {
    result = operators[operator](a, b)
    result_screen.innerHTML = result
    firstEntry = true
    operatorSelected = false
    result_screen.classList.remove('blink')
}



// create the number pad dynamically 

for (let i = 0; i < numbers.length; i++) {
    let button = document.createElement('input')
    button.type = 'Button'
    button.id = 'button-number'
    button.className='numPad'
    button.value = i
    button.onclick = function () { numbers_store(i) }
    number_buttons.appendChild(button)
}

Object.keys(operators).forEach((key) => {
    let operator = document.createElement('input')
    operator.type = 'Button'
    operator.id = 'button-operator'
    operator.value = key
    operator.onclick = function () { operator_store(key) }
    operators_buttons.appendChild(operator)
})


