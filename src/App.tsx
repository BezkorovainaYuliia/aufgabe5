import './App.css'
import CharacterGallery from "./components/CharacterGallery.tsx";
import {useState} from "react";
import {characters} from "./Characters.ts";
import {Route, Routes} from "react-router-dom";
import WelcomPage from "./WelcomPage.tsx";
import {Header} from "./Header.tsx";
import CharacterDetailCard from "./components/CharacterDetailCard.tsx";
import NewCharacterCard from "./NewCharacter.tsx";

export default function App() {
    const [searchText, setSearchText] = useState("");
    const [characterList, setCharacterList] = useState(characters);

    function sortList() {
       setCharacterList(characterList
            .slice()
            .sort((a, b) => a.name.localeCompare(b.name)));
    }


    const filteredCharacters = characters
        .filter((character) => character.name.toLowerCase().includes(searchText.toLowerCase()));


    return (
        <>
            <Header />
            <Routes>
                <Route path={"/"} element={<WelcomPage/>}/>

                <Route path={"/character"}
                       element={
                    <>
                        <input type="text" onChange={(e) => setSearchText(e.target.value)} placeholder="Search for a character"/>
                        {
                            filteredCharacters.length > 0
                                ? <CharacterGallery characters={characterList.filter((character) =>
                                    character.name.toLowerCase().includes(searchText.toLowerCase()))} sortList={sortList}/>
                                : <p>No characters found</p>
                        }
                        </>
                } />
                <Route path={"/character/:id"} element={<CharacterDetailCard />}/>
                <Route path={"/newcharacter"} element={<NewCharacterCard/>} />
            </Routes>

        </>
    );
}
