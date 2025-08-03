function sumArguments(...args) {
    return args.reduce((acc, curr) => acc + curr, 0);
}

function degreesToRadians(degrees) {
    return degrees * (Math.PI / 180);
}

function printTrigValues(degrees) {
    const radians = degreesToRadians(degrees);
    console.log(`For ${degrees} degrees:`);
    console.log(`sin: ${Math.sin(radians)}`);
    console.log(`cos: ${Math.cos(radians)}`);
    console.log(`tan: ${Math.tan(radians)}`);
}

const sum = sumArguments(10, 20, 30, 40);
console.log("Sum of arguments:", sum);

printTrigValues(30);