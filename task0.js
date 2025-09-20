// В программе объявлены две переменные — price и range. Переменная range может принимать одно из трех строковых значений — month/day/week. Переменная price хранит в себе числовое значение. Необходимо написать программу, которая формирует строку с использованием данных переменных по следующему шаблону: 
// <значение price> Р в <эквивалент значения range на русском языке> 
// Пример значений переменных: 
// let price = 10000 
// let range = "day" 
// Пример результата:
// 10000 Р в день

const price = Number(prompt('Введите сумму в рублях'))
const range = prompt('Введите период (month,week or day)')
let output


const formattedPrice = price.toLocaleString('ru-RU',{style: "currency", currency:"RUB"})
let rangeTranslate = {"month":"месяц",
    "day":"день",
    "week":"неделю",
}
if (range === "month" || range ==="week" || range ==="day" ){
 output = `${formattedPrice} в ` + rangeTranslate[range]
}else{
    output = "Введено не правильное значение"
}

console.log(output)