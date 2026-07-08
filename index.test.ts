import { printRule } from "./index"

test('fizzbuzz returns "Fizz" for 3', () => {
    expect(printRule(3)).toBe('Fizz');
});

test('fizzbuzz returns "FizzBuzz" for 15', () => {
    expect(printRule(15)).toBe('FizzBuzz');
});

test('fizzbuzz returns 1 for 1', () => {
    expect(printRule(1)).toBe(1);
});

test('fizzbuzz returns "FizzBang" for 21', () => {
    expect(printRule(21)).toBe('FizzBang');
});

test('fizzbuzz returns "Bong" for 33', () => {
    expect(printRule(33)).toBe('Bong');
});

test('fizzbuzz returns "FezzBuzz" for 65', () => {
    expect(printRule(65)).toBe('FezzBuzz');
});

test('fizzbuzz returns "FizzFezzBuzz" for 195', () => {
    expect(printRule(195)).toBe('FizzFezzBuzz');
});

test('fizzbuzz returns "FezzBong" for 143', () => {
    expect(printRule(143)).toBe('FezzBong');
});

test('fizzbuzz returns "BuzzFizz" for 255', () => {
    expect(printRule(255)).toBe('BuzzFizz');
});