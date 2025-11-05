'use client'

import Link from "next/link";
import { useState } from "react";

import { useRouter } from 'next/navigation'
export default function Home() {

  const router = useRouter();
  const navigate = (name) => {
    router.push(name)
  }


  return (

    <>

      {/* <h1>  This is Routing Concept in Next Js..... </h1> */}

      {/* <Link href={"/login"}> Go to Login Page .....</Link>

      <br />
      <br />

      <Link href={"/about"}> Go to About Page ... </Link>

      <br />
      <br />

      <button onClick={() => navigate("/login")}> Go to Login Page </button>
      <br />
      <br />
      <button onClick={() => navigate("/about")}> Go to About Page ..</button> */}


      {/* <h1> Fetch Data with Api in Client Components....</h1>
      <Link href={"/productlist"}> Go to Product List ....</Link>

      <br />
      <br />

      <Link href={"/productData"}> Go to Server Product Page ....</Link> */}

      {/* <h1> This is Css Content ....</h1> */}

      <main>

        <h1 className="main"> Css Modules with Next js ...</h1>

             <h2 className="main"> Css Modules with Next js ...</h2>
                 <h1 className="main"> Css Modules with Next js ...</h1> 
      </main>
    </>
  );
}

