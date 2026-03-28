import heroes, { type Owner } from "../data/heroes";


//console.log(heroes);

export const getHeroById = (id: number) => {
    return heroes.find((hero) => hero.id === id);
}


export const getHeroByOwner = (owner: Owner) => {
    return heroes.filter((hero) => hero.owner === owner);
}
console.log(getHeroById(2));
console.log(getHeroByOwner("Marvel"));
