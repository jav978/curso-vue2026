
import type { Hero } from "../data/heroes";
import { getHeroById } from "./07-imp-exp";

// console.log('Inicio');

// new Promise((resolve, reject) => {
//     // Cuerpo de la promesa

//     setTimeout(() => {
//         //resolve('Mi amigo Cumplio');
//         reject('Mi amigo no cumplio');
//     }, 1000);
// }).then((message)=>console.log(message))
// .catch(errorMessage => console.log(errorMessage))
// .finally(()=>console.log('Fin de la promesa'))

// console.log('Fin');

// const getHeroByIdAsync = (id: number): Promise<Hero> => {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       const hero = getHeroById(id);
//       if (hero) {
//         resolve(hero);
//       } else {
//         reject(`Heroe no encontrado #${id}`);
//       }
//     }, 1500);
//   });
// };

// getHeroByIdAsync(200)
//   .then((hero) => console.log("El nombre del heroe es:", hero.name))
//   .catch((error) => console.log(error));


// Codigo limpio 

const getHeroByIdAsync = (id: number): Promise<Hero> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const hero = getHeroById(id);
      hero ? resolve(hero):reject(`Heroe no encontrado #${id}`);     
      
    }, 1500);
  });
};

getHeroByIdAsync(2)
  .then((hero) => console.log("El nombre del heroe es:", hero.name))
  .catch((error) => console.log(error));
