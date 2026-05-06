type pokemonDetails = {
  name: string;
  type: string;
  health: number;
  attack: number;
  defense: number;
  specialAttack: number;
  specialDefense: number;
  speed: number;
};

type pokemonBasicDetails = {
  name: string;
  type: string;
  health: number;
};

function isPokemon(
  pokemon: pokemonBasicDetails,
): pokemon is pokemonBasicDetails {
  return (
    typeof pokemon.name === "string" &&
    typeof pokemon.type === "string" &&
    typeof pokemon.health === "number"
  );
}

function hasAllPokemonDetails(
  pokemon: pokemonDetails,
): pokemon is pokemonDetails {
  return (
    isPokemon(pokemon) &&
    typeof pokemon.attack === "number" &&
    typeof pokemon.defense === "number" &&
    typeof pokemon.specialAttack === "number" &&
    typeof pokemon.specialDefense === "number" &&
    typeof pokemon.speed === "number"
  );
}

function getPokemonHealth(pokemon: pokemonDetails): number | string {
  if (isPokemon(pokemon)) {
    return pokemon.health;
  }
  return `Invalid pokemon data.`;
}

function getAllThePokemonInfo(pokemon: pokemonDetails): string | object {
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

const getPokemonInfo =
  (pokemon: pokemonBasicDetails) => (): string | pokemonBasicDetails => {
    if (isPokemon(pokemon)) {
      const { name, type, health } = pokemon;
      const pokemonObj = { name, type, health };
      return `This is the pokemon named as: ${pokemonObj.name}, it is of type: ${pokemonObj.type} and has health points: ${pokemonObj.health}.`;
    } else {
      return `Invalid pokemon data.`;
    }
  };

console.log(
  getPokemonInfo({ name: "Pikachu", type: "Electric", health: 35 })(),
);
console.log(
  getAllThePokemonInfo({
    name: "Charizard",
    type: "Fire/Flying",
    health: 78,
    attack: 84,
    defense: 78,
    specialAttack: 109,
    specialDefense: 85,
    speed: 100,
  }),
);
