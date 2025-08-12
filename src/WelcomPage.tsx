import React from "react";

export default function WelcomPage(){
    const [name, setName] = React.useState("my Guest");
    return (
        <div>
            <h1>Willkommen {name}</h1>
            <input type="text"
                   onChange={(e) => setName(e.target.value)}
                   placeholder="Dein Name ist ...."/>
        </div>
    )
}