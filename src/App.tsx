import DogList from "./components/DogList.tsx";
import styled from "styled-components";
import {useEffect, useState} from "react";
import type {Dog} from "./interfaces/Dogs.ts";

const ParentDiv=styled.div`
    justify-content: center;
    width: 95vw;
    margin: auto;
    border: 8px gold dotted;
`;
const MainTitle=styled.h1`
    margin: 0;
    padding: 2% 0;
    text-align: center;
    background-color: beige;
`

export default function App(){

    // useState Hook to store Data.
    const [data, setData] = useState<Dog[]>([]);

    // useEffect Hook for error handling and re-rendering.
    useEffect(() => {
        async function fetchData(): Promise<void> {
            const rawData = await fetch("https://dogapi.dog/api/v2/breeds");
            const json = await rawData.json();
            setData(json.data);
        }
        fetchData()
            .then(() => console.log("Data fetched successfully"))
            .catch((e: Error) => console.log("There was the error: " + e));
    }, []);

    return(
        <ParentDiv>
            <MainTitle>Dog Breeds</MainTitle>
            <DogList data={data}></DogList>
        </ParentDiv>
    )
}
