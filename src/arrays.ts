let temperatures: number[] = [68, 72, 75, 70];

temperatures.push(73);
temperatures[1] = 74;
console.log(temperatures[0]);
console.log(temperatures.length);

// temperatures.push("warm");

console.log(temperatures);

let person: [string, number] = ["Lance", 56];

person[0] = "Bob";
person[1] = 57;
console.log(person[0]);
console.log(person[1]);

// person[0] = 87;