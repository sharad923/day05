import React,{useState,useEffect,useCallback} from "react";
import ReactDOM from "react-dom/client";
import Header from "./src/header";
import Body from "./src/body";
function GithubProfile()
{
    return(
        <>
        <Header></Header>
        <Body></Body>


        </>
    )

}

ReactDOM.createRoot(document.getElementById('root')).render(<GithubProfile/>)