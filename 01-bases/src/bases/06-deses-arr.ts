const character = ['Gandalf', 'Frodo', 'Sam', 'Merry', 'Pippin'];

const [g,f,s,m,p] = character;

console.log(g,f,s,m,p);


const returnArray = () =>{
    return ['ABC', 123] as const;
}

const [letters, numbers] = returnArray() 

console.log(letters.toLocaleLowerCase(), numbers * 6);