import * as readlineSync from 'readline-sync';

var rule3: string | boolean = true;
var rule5: string | boolean = true;
var rule7: string | boolean = true;
var rule11: string | boolean = true;
var rule13: string | boolean = true;
var rule17: string | boolean = true;

function printRule(i : number): string | number {
    let outs : string[] = [];

    if (i % 3 === 0 && rule3)
        outs.push("Fizz");
    if (i % 5 === 0 && rule5)
        outs.push("Buzz");
    if (i % 7 === 0 && rule7)
        outs.push("Bang");
    if (i % 11 === 0 && rule11)
        outs = ["Bong"]

    if (i % 13 === 0 && rule13) {
        outs.push("B");
        for (let j = 0; j < outs.length; j++)
            if (outs[j][0] === "B") {
                outs.splice(j, 0, "Fezz");
                break;
            }
        outs.pop();
    }

    if (i % 17 === 0 && rule17)
        outs.reverse();

    if (outs.length !== 0)
        return outs.join("")
    else
        return i;
}

// This is our main function
function fizzbuzz(n : number): void {
    let i: number;
    for (i = 1; i <= n; i++) {
        console.log(printRule(i));
    }
}

rule3 = readlineSync.keyInYN("Fizz rule for 3")
rule5 = readlineSync.keyInYN("Buzz rule for 5")
rule7 = readlineSync.keyInYN("Bang rule for 7")
rule11 = readlineSync.keyInYN("Bong rule for 11")
rule13 = readlineSync.keyInYN("Fezz rule for 13")
rule17 = readlineSync.keyInYN("Reverse rule for 17")
fizzbuzz(readlineSync.questionInt("Number of steps: "));