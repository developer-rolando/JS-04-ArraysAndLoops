const names = ['Phoebe', 'Ross', 'Chandler', 'Joey', 'Monica', 'Rachel'];

let secretSociety = "";

for (const nam of names) {
    secretSociety += nam[0];
}

console.log(secretSociety.split("").sort().join(""));
