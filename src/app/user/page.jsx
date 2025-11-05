
"use client"

import { useState } from "react"

export default function User() {

    const [data, setData] = useState({ backgroundColor: "green" })
    const H = () => {
        setData({ backgroundColor: "red" })
    }
    return (

        <>

            <h1 style={{ backgroundColor: "red", color: "white" }}> This is user Components...</h1>
            <h2>this is h2 components in user components</h2>
            <h3 style={data}>Heading h3 ....</h3>

            <button onClick={H}> Update Style ....</button>
        </>
    )
}

