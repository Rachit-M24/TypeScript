"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function isPokemon(pokemon) {
    return (typeof pokemon.name === "string" &&
        typeof pokemon.type === "string" &&
        typeof pokemon.health === "number");
}
function hasAllPokemonDetails(pokemon) {
    return (isPokemon(pokemon) &&
        typeof pokemon.attack === "number" &&
        typeof pokemon.defense === "number" &&
        typeof pokemon.specialAttack === "number" &&
        typeof pokemon.specialDefense === "number" &&
        typeof pokemon.speed === "number");
}
function getPokemonHealth(pokemon) {
    if (isPokemon(pokemon)) {
        return pokemon.health;
    }
    return `Invalid pokemon data.`;
}
function getAllThePokemonInfo(pokemon) {
    if (hasAllPokemonDetails(pokemon)) {
        return {
            name: pokemon.name,
            type: pokemon.type,
            health: pokemon.health,
            attack: pokemon.attack,
            defense: pokemon.defense,
            specialAttack: pokemon.specialAttack,
            specialDefense: pokemon.specialDefense,
            speed: pokemon.speed,
        };
    }
    return `Invalid pokemon data.`;
}
const getPokemonInfo = (pokemon) => () => {
    if (isPokemon(pokemon)) {
        const { name, type, health } = pokemon;
        const pokemonObj = { name, type, health };
        return `This is the pokemon named as: ${pokemonObj.name}, it is of type: ${pokemonObj.type} and has health points: ${pokemonObj.health}.`;
    }
    else {
        return `Invalid pokemon data.`;
    }
};
console.log(getPokemonInfo({ name: "Pikachu", type: "Electric", health: 35 })());
console.log(getAllThePokemonInfo({
    name: "Charizard",
    type: "Fire/Flying",
    health: 78,
    attack: 84,
    defense: 78,
    specialAttack: 109,
    specialDefense: 85,
    speed: 100,
}));
//# sourceMappingURL=moreTypes.js.map