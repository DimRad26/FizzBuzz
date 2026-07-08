// This is our main function
function fizzbuzz(): void {
    console.log("Hello, World!");
    let i: number;
    for (i = 1; i <= 100; i++) {
        if (i % 11 === 0) {
            console.log("Bong");
            continue;
        }
        let str : string = "";
        if (i % 3 === 0)
            str += "Fizz";
        if (i % 5 === 0)
            str += "Buzz";
        if (i % 7 === 0)
            str += "Bang";

        if (str != "")
            console.log(str);
        else
            console.log(i);
    }
}

// Now, we run the main function:
fizzbuzz();