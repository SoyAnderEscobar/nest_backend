
export const pokemon_id =[1,2,3,4,5,6,7,8,9,10];


// pokemon.push('jsadfas'); // esto no es posible porque pokemon es un objeto y no un array, por lo tanto no tiene el método push
interface Pokemon {
    id: number;
    name: string;
    type?: string;// esta es una propiedad opcional, no es necesario que el objeto tenga esta propiedad para ser considerado un Pokemon
}


export const bulbasur: Pokemon = {
    id: 1,
    name: 'Bulbasaur'
}

export const ivysaur: Pokemon = {
    id: 2,
    name: 'Ivysaur',
    type: 'Grass/Poison'
}

export const pokemons: Pokemon[] = []; // esto es un array de objetos Pokemon, por lo tanto puede contener objetos que cumplan con la interfaz Pokemon

pokemons.push(bulbasur, ivysaur); // esto es posible porque pokemon es un array de objetos Pokemon, por lo tanto tiene el método push


console.log(pokemons);