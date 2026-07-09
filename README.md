# FizzBuzz

FizzBuzz task for 3rd day of bootcamp.

## User interaction

First of all, the user is prompted to tell the program the number of steps
it runs to. It uses a simple ```readlineSync.questionInt()``` to do so; Then
the user is asked a series of questions of type **[y/n]** to determine which
of the rules to be used. The questions are just a call for ```readlineSync.keyInYN()```
whic outputs a ***string | boolean*** value.

---

## Core Idea for implementation

To let the user decide which rule to be used, the system had to be 
designed from the ground up with that in mind. That being said, FizzBuzz
has at its core a strings vector named ```outs``` which adds the different words
for each rule. The program checks its rules in the best order that I found:
- Multiple of 3 *(Fizz)*
- Multiple of 5 *(Buzz)*
- Multiple of 7 *(Bang)*
- Multiple of 11 *(Replaces everythiong with Bong)*
- Multiple of 13 *(Inserts Fezz behind the first 'B' starting word)*
- Multiple fo 17 *(Reverses the order of words)*

---

## Rules 3, 5 and 7

Self explenatory, they just add at the end of the ```outs``` vector.
```
outs.push("Fizz/Buzz/Bang");
```

## Rule 11

Also quite simple, it changes the ```outs``` list disregarding any changes already made.
```
outs = ["Bong"];
```

## Rule 13

This one aims to search and insert into the list before the first word
that starts with 'B' the word 'Fezz'. To do so the program uses ```outs.splice(index, 0, ''Fezz'');```
to place the word at the right place. ```index``` is the position of the first word that starts with 'B',
fout by ```outs.findIndex(word => word.startsWith("B"))```, ```0``` the number of deleted items (0 because its a replace).
<br><br>
***But wait, what if there is no word with 'B'?*** To make sure the program takes that
into account and still runs as intended, we add a word that starts with 'B' at
the end, and then we pop it so it acts as a ***B****ackup* and the word
'Fezz' gets inserted.
```
    if (i % 13 === 0 && rule13) {
        outs.push("B");
        const index = outs.findIndex(word => word.startsWith("B"));
        outs.splice(index, 0, "Fezz");
        outs.pop();
    }
```

## Rule 17

Again, simple, the list just gets reverse.
```
outs.reverse();
```

---

## Tests

The tests take the function ```printRule()``` which takes a number and the rules
to be applied *(By default, all rules are to be applied)* and check its output
with the expected output.
<br><br>

***Note:*** *The tests used are the ones provided as example in the document.*