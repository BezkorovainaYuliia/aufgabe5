import type {Character} from "../types/RickAndMortyCharacter.ts";
import CharacterCard from "./CharacterCard.tsx";
import "./CharacterGallery.css";

type CharacterGalleryProps = {
    characters: Character[];
    sortList():void;
}

export default function CharacterGallery(props: Readonly<CharacterGalleryProps>) {
    const cards = props.characters.map((character) => <CharacterCard key={character.name} character={character}/>);



    return (
        <>

            <button onClick={props.sortList}>Alphabet sort by name</button>

        <div className="character-gallery">
            {cards}
        </div>
        </>
    );
}
