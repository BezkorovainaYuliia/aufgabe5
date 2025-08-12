import type {Character} from "../types/RickAndMortyCharacter.ts";
import "./CharacterCard.css";
import React, {type FormEvent} from "react";

type CharacterCardProps = {
    character: Character;
}


export default function CharacterCard(props: Readonly<CharacterCardProps>) {

    const [kommentar, setKommentar] = React.useState<string>()

    function handleSubmit(e : FormEvent<HTMLFormElement> ) {
        e.preventDefault()
        console.log(props.character.name)
        console.log(kommentar)
    }


    return (
        <div className="character-card">
            <img src={props.character.image} alt={props.character.name}/>
            <div className="character-card-info">
                <h3>{props.character.name}</h3>
                <p>Species: {props.character.species}</p>
                <p>Status: {props.character.status}</p>

                <form onSubmit={handleSubmit}>
                    <label>Kommentar:
                        <input onChange={(event) => {setKommentar(event.target.value);}}
                               placeholder={"Enter Your kommentar"}
                               type="text"
                               name="kommentar"/>

                    </label>
                    <button type={"submit"}>Send</button>
                </form>


            </div>
        </div>
    );
}
