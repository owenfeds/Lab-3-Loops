let number = -1

if (number > 0) {
    console.log('number is greater than 0')
} else if (number < 0) {
    console.log('number is less than 0')
} else {
    console.log('number is 0')
}

var day = 6;

switch (day) {
    case 1:
        console.log('monday')
        break;
    case 2:
        console.log('tuesday')
        break;
    case 3:
        console.log('wednesday')
        break;
    case 4:
        console.log('thursday')
        break;
    case 5:
        console.log('friday')
        break;
    case 6:
        console.log('saturday')
        break;
    case 7:
        console.log('sunday')
        break;
}

for (let i = 1; i <= 5; i++) {
    console.log(i)
}

let i = 1;

while (i <= 5) {
    console.log(i++)
}

let j = 1;

do {
    console.log(j, j++)
} while (j <= 5) 
   
for (let i = 1; i <= 5; i++) {
    
if (i === 3) 
    break;
console.log(i)
    continue;
}
console.log(i)

let globalVar = "I'm global!";
 
function test() {
    let localVar = "I'm local!";
    console.log(localVar);
}
console.log(globalVar);

