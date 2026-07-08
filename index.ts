// This is our main function
function fizzbuzz(): void {
    console.log("Hello, World!");
    let i: number;
    for (i = 1; i <= 200; i++) {
        let outs : string[] = [];
        if (i % 3 === 0 && i % 11 != 0)
            outs.push("Fizz");
        if (i % 13 === 0)
            outs.push("Fezz");

        if (i % 11 === 0) {
            console.log(outs + "Bong");
            continue;
        }

        if (i % 5 === 0)
            outs.push("Buzz");
        if (i % 7 === 0)
            outs.push("Bang");

        if (outs.length !== 0)
            console.log(outs.join(""));
        else
            console.log(i);
    }
}

// Now, we run the main function:
fizzbuzz();