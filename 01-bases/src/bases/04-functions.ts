
// function greetPerson(name: string) {
//     return `Hola, ${name}`;
// }


// const greetPerson = (name: string) => {
//     return `Hola, ${name}`;
// }
// const greetPerson = (name: string) => `Hola, ${name}`;

// console.log(greetPerson(["Juan", "Pedro", "Maria"][Math.round(Math.random() * 2)]));

// const getUser = (uid: string ) =>{
//     return{
//         uid: uid,
//         username: "El_Papi1502"
//     }
// }

// console.log(getUser("XYZ-001"));

export const heroes = [
    {
        id:1,
        name:"Spiderman"
    },
    {
        id:2,
        name:"Ironman",
        power:"Money",

    }
];

const hero = heroes.find((hero) => hero.id === 2);
console.log(hero?.power?.toUpperCase() ?? "No power");