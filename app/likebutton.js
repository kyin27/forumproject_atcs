'use client';
import { useState } from "react";

export default function LikeButton() {
    const [likes, setLikes] = useState(0);

    function handleClick() {
        console.log("like goes up by 1")
        setLikes(likes+1)
    }

    return <button onClick={handleClick}>like ({likes})</button>
}