import {useNavigate} from "react-router-dom";

export function Header(){
    const navi = useNavigate();

    function wilkommenButton(){
        navi("/")
    }

    function characterGalleryButton(){
        navi("/character")
    }


    return (
        <>
            <title>Navi</title>
            <button onClick={wilkommenButton}>Willkommen</button>
            <button onClick={characterGalleryButton}>Character Gallery</button>
        </>
    )
}