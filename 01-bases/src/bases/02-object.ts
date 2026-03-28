export const person = {
    firstName: "Jose",
    lastName: "Vasquez",
    age: 45,
    address: {
        city: "Caracas",
        country: "Venezuela",
        municipio: "Libertador",
        avenida: "Las Americas con la Avenida Gran Colombia",
        residencia: "Barbara",
        apartamento: "Pent House",
        zipCode: "1010",
        lat: 12.123,
        lng: 12.123

    }
} 

//as const;

//const person2 = {...person, adresss:{...person}};

const person2 = structuredClone(person);

person2.firstName = "Maria";
person2.lastName = "Lopez";
person2.address.city = "Maracaibo";

console.log({person});

console.log({person2});
