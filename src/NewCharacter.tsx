import {type FormEvent, useState} from "react";

export default function NewCharacterCard() {
    const [name, setName] = useState<string>()
    const [species, setSpecies] = useState<string>()
    const [status, setStatus] = useState<string>()

    function handleSubmit(e : FormEvent<HTMLFormElement> ) {
        e.preventDefault()
        console.log({name: name,
            species: species,
            status: status
        })
        setStatus("")
        setName("")
        setSpecies("")
    }

    return (
<>
        <form onSubmit={handleSubmit} name="newCharacter">
            <label >Name:
                <input onChange={(event) => {setName(event.target.value);}}
                       placeholder={"Enter Your Name"}
                type="text"
                       name={"name"}/>
            </label><br/>
            <label>Species:
                <input onChange={(event) => {setSpecies(event.target.value);}}
                       placeholder={"Enter Your Species"}
                       type="text"
                       name={"species"}/>
            </label><br/>
            <label>Status:
                <input onChange={(event) => {setStatus(event.target.value);}}
                       placeholder={"Enter Your Status"}
                       type="text"
                       name={"status"}/>
            </label><br/>
            <button type={"submit"}>Send</button>
        </form>
</>
    )
}