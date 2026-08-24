// variable and assignment, comparision and airthematic operator practice

// let num1 = parseFloat(prompt('Enter a number'))
// let operator = prompt('Enter a operator: + - * /')
// let num2 = parseFloat(prompt('Enter a number'))

// let result;

// switch (operator) {
//     case "+":
//         result = num1 + num2;
//         break;
//     case '-':
//         result = num1 - num2
//         break;
//     case '*':
//         result = num1 * num2
//         bresk;
//     case '/':
//         result = num2 !== 0 ? num1 / num2 : '0 is invalid'
//     default:
//         result = "Invalid operator"
//         break;
// }

// alert(result)

// operators ternary

// let status = 20;

// let result = status >= 100 ? "Gold" : status >= 60 ? "Silver" : "Bronze";
// console.log(result);


// Game state calculator

// let baseHealth = 100;
// let damage = 50;
// let mana = 25;

// let currentHealth = baseHealth - damage;
// let healthPercentage = (currentHealth/baseHealth) * 100

// let healthState = currentHealth <= 0 ? 'Fainted' : currentHealth >= 25 ? 'All Right' : 'Critical';
// let canCastUltimate = mana <= 50 && currentHealth > 50 ? 'Ready' : 'Not Ready'

// console.log(`Health Status: ${healthState}`)
// console.log(`Can Cast Mana: ${canCastUltimate}`)

// Control Flow practice 

let missionProgress = 0
let didSideQuests = false

if(missionProgress >= 40 && missionProgress <= 49){
        console.log(`Your result is ${missionProgress} your grade is F`)
}
else if(missionProgress >= 50 && missionProgress <= 59){
    console.log(`Your result is ${missionProgress} your grade is E`)
}
else if(missionProgress >= 60 && missionProgress <= 69){
    console.log(`Your result is ${missionProgress} your grade is D`)
}
else if(missionProgress >= 70 && missionProgress <= 79){
    console.log(`Your result is ${missionProgress} your grade is C`)
}
else if(missionProgress >= 80 && missionProgress <= 89){
    console.log(`Your result is ${missionProgress} your grade is B`)
}
else if(missionProgress >= 90 && missionProgress <= 100){
    console.log(`Your result is ${missionProgress} your grade is A`)
}

else{
    switch (didSideQuests) {
        case true:
                console.log(`Your result is ${missionProgress}, but your side Quests saved you`)
            break;
        case false:
                alert('Lazified Substance')
                console.log(`Your result is ${missionProgress}, your grade is lower than F and you didnt tried to do side quests`)

        default:
            break;
    }
}