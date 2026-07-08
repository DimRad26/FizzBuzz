import * as readlineSync from 'readline-sync';

// This is our main function
function fizzbuzz(): void {
    console.log("Hello, World!");
    let n: number = readlineSync.questionInt("Number of steps: ");
    let i: number;
    for (i = 1; i <= n; i++) {
        let outs : string[] = [];

        if (i % 3 === 0)
            outs.push("Fizz");
        if (i % 5 === 0)
            outs.push("Buzz");
        if (i % 7 === 0)
            outs.push("Bang");
        if (i % 11 === 0)
            outs = ["Bong"]

        if (i % 13 === 0) {
            outs.push("B");
            for (let j = 0; j < outs.length; j++)
                if (outs[j][0] === "B") {
                    outs.splice(j, 0, "Fezz");
                    break;
                }
            outs.pop();
        }

        if (i % 17 === 0)
            outs.reverse();

        if (outs.length !== 0)
            console.log(outs.join(""));
        else
            console.log(i);
    }
}

// Now, we run the main function:
fizzbuzz();