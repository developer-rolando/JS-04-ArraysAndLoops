const array = [-1,-3,-5,4,6767];

let positivos = 0;
let negativos = 0;
let positiveDominance = true;

for (const num of array) {
    if (num >= 0) {
        positivos++;
    }else{
        negativos++;
    }
}

if(positivos < negativos){
    positiveDominance = false;
}else if(positivos == negativos){
    positiveDominance = "En equilibrio";
}

console.log(positiveDominance);