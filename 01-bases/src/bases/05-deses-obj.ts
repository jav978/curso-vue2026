//Interfaces
interface Hero {
    id: number;
    name: string;
    lastName: string;
    age: number;
    codeName: string;
    power?: string;
}
//Objetos
export const person: Hero[] = [{
    id: 1,
    name: "Tony",
    lastName: "Stark",
    age: 30,
    codeName: "Ironman",
   
},
{
    id: 2,
    name: "Bruce",
    lastName: "Wayne",
    age: 35,
    codeName: "Batman",
    power: "Money"
},{
    id: 3,
    name: "Clark",
    lastName: "Kent",
    age: 30,
    codeName: "Superman",
    power: "Super Force"
},{
    id: 4,
    name: "Barry",
    lastName: "Allen",
    age: 25,
    codeName: "Flash",
    power: "Super Speed"
},{
    id: 5,
    name: "Diana",
    lastName: "Prince",
    age: 25,
    codeName: "Wonder Woman",
    power: "Super Strength"
}];

//Desestructuracion
// const {age, codeName, name, lastName, power="No tiene poder"} = person[0];

//Impresion
// console.log({age, codeName, name, lastName, power});

interface CreateHeroArgs {
    name: string;
    lastName: string;
    age: number;
    codeName: string;
    power?: string;
}



const createHero = ({name, lastName, age, codeName, power}: CreateHeroArgs)=> ({
    id: 1,
    name,
    lastName,
    age,
    codeName,
    power: power ?? "No tiene poder"
});

console.log( person.map( createHero ) );

// listar heroes
person.map((hero) => {
    console.log(hero);
});