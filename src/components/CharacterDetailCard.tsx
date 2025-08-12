import "./CharacterCard.css";
import {useParams} from "react-router-dom";
import {characters} from "../Characters.ts";


export default function CharacterDetailCard() {

    //! const { id } = useParams();

    const params = useParams();
    const id = params.id;

    const character = characters.find(c => c.id.toString() === id);

    if (!character) {
        return <p>Character not found</p>;
    }

    return (
        <div className="character-card">
            <img src={character.image} alt={character.name}/>
            <div className="character-card-info">
                <h3>{character.name}</h3>
                <p>Species: {character.species}</p>
                <p>Status: {character.status}</p>
            </div>
        </div>
    );
}