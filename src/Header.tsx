import {useNavigate} from "react-router-dom";

export function Header(){
    const navi = useNavigate();

    function wilkommenButton(){
        navi("/")
    }

    function characterGalleryButton(){
        navi("/character")
    }

    function newCharacterButton(){
        navi("/newcharacter")
    }


    return (
        <>
            <title>Navi</title>
            <button onClick={wilkommenButton}>Willkommen</button>
            <button onClick={characterGalleryButton}>Character Gallery</button>
            <button onClick={newCharacterButton}>New Character</button>
        </>
    )
}