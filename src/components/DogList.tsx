import styled from "styled-components";
import type {Dog} from "../interfaces/Dogs.ts";

const AllDogsDiv = styled.div`
    display: flex;
    flex-wrap: wrap;
    justify-content: space-evenly;
    background-color: burlywood;
    padding: 5%;
`;

const SingleDogsDiv = styled.div<{ hypoallergenic: boolean }>`
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    width: 30%;
    padding: 2%;
    margin: 1%;
    text-align: center;
    border-radius: 8px;
    border: 3px solid yellow;
    background-color: ${(props) =>
            props.hypoallergenic ? "red" : "darkseagreen"};

`

const DogName = styled.h2`
margin: 1% 0;`

const DogDescription = styled.p`
font-size: 16px;
margin: 2px 0;`

const DogMoreInfo = styled.p`
font-size: 14px;
margin: 1px 0;`

export default function DogList(props: { data: Dog[] }) {
    return (
        <AllDogsDiv>
            {props.data.map((d: Dog) => (
                <SingleDogsDiv key={d.id} hypoallergenic={d.attributes.hypoallergenic}>
                    <DogName>
                        {d.attributes.name}
                    </DogName>
                    <DogDescription>
                        {d.attributes.description}
                    </DogDescription>
                    <DogMoreInfo>
                        Life Expectancy: {d.attributes.life.min}- {d.attributes.life.max}
                    </DogMoreInfo>
                    <b>
                    <DogMoreInfo>
                        {d.attributes.hypoallergenic ? "Hypoallergenic" : "Not Hypoallergenic"}
                    </DogMoreInfo>
                    </b>
                </SingleDogsDiv>
            ))}
        </AllDogsDiv>
    )
}
