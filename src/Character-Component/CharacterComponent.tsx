import type { ICourse } from "../models/ICourse";
import './CharacterComponents.css';

interface CharacterComponentProps {
    item: ICourse;
}

export const CharacterComponent = (props: CharacterComponentProps) => {
    return (
        <div className="my-10">
            <h3>{props.item.title} {props.item.monthDuration} міс. {props.item.hourDuration} год.</h3>
            <p>{props.item.modules.join(", ")}</p>
        </div>
    );
};
