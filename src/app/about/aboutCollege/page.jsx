'use client'

import Link from "next/link"



export default function AboutStudent() {
    return (
        <>
            <h1> This is About Student Page Component</h1>
           <Link href={"/about"}> Go to About Page </Link>

        </>
    )
}