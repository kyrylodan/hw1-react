import './App.css';
import { CharacterComponent } from "./Character-Component/CharacterComponent";
import { coursesArray } from "./data/data";

function App() {
    return (
        <>
            {coursesArray.map((course, index) => (
                <CharacterComponent key={index} item={course} />
            ))}
        </>
    );
}

export default App;

