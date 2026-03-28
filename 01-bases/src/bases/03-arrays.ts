
const numberArray : number[] = [1,2,3,4,5];
numberArray.push(6);


const numberArray2 = [...numberArray];
numberArray2.push(7);

const numberArray3 = [...numberArray2.slice(0,6)];
numberArray3.push(8);

console.log({numberArray,numberArray2,numberArray3});

export {}

 