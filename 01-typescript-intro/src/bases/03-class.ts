import axios from 'axios';
import type { PokeapiResponse } from '../interfaces/pokeapi-response.interface';


export class pokemon {

    //getter es una función que se ejecuta cada vez que se accede a la propiedad imageUrl, por lo tanto se puede usar para calcular el valor de la propiedad en tiempo de ejecución, en este caso se usa para construir la URL de la imagen del pokemon a partir de su id
    get imageUrl(): string {
        return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${this.id}.png`;
    }


    constructor (public readonly id: number, public name: string) {
        console.log(`Pokemon ${this.name} with id ${this.id} has been created.`);
    }

    scream(): void {
        console.log(`${this.name}`.toUpperCase() + '!!!');
        this.speak();
    }

    private speak(): void {
        console.log(`${this.name} says: Pika Pika!`);
    }

    async getMoves(){
        // return 10;

        // el { data } es una destructuración del objeto que devuelve axios, ya que axios devuelve un objeto con varias propiedades, entre ellas la propiedad data que contiene la respuesta de la API, por lo tanto se puede usar la destructuración para obtener directamente la propiedad data sin tener que acceder a ella a través del objeto completo
        const {data} = await axios.get<PokeapiResponse>(`https://pokeapi.co/api/v2/pokemon/${this.id}`);
        console.log(data.moves);
        // const moves = resp.data.moves.map((move: any) => move.move.name);

        return data.moves;
    }

    // public id: number;
    // public name: string;


    // constructor (id: number, name: string) {
    //     this.id = id;
    //     this.name = name;
    //     console.log(`Pokemon ${this.name} with id ${this.id} has been created.`);
    // }

}
    export const pikachu = new pokemon(25, 'Pikachu');
    
    // console.log(pikachu.scream()); // esto es posible porque imageUrl es un getter, por lo tanto se puede acceder a él como si fuera una propiedad, pero en realidad es una función que devuelve un string
    // pikachu.name = 'Raichu'; // esto es posible porque la propiedad name no es readonly, por lo tanto se puede modificar después de la creación del objeto
    // pikachu.id = 26; // esto no es posible porque la propiedad id es readonly, por lo tanto no se puede modificar después de la creación del objeto

    // console.log(pikachu.getMoves());
    pikachu.getMoves();
