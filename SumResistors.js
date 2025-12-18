const resistors = [-1, 5, 6, 3];

let sumResistance = 0;

for (const resistor of resistors) {
    sumResistance += Math.abs(resistor);
}

console.log(`${sumResistance} ohms`)



