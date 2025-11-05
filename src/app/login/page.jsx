'use client'

import Link from "next/link";
import { useRouter } from "next/navigation";


export default function LoginPage() {
    const router = useRouter();

    return (
        <>
            <h1> This is Login page .....</h1>

            <Link href={"/"}> Go to Home Page .....</Link>
            <br />
            <br />
            <button onClick={() => router.push("/")}> Go to Home Page ...</button>
            <br />
            <br />
            <Link href={"/login/loginStudent"}> Go to Login Student Page....</Link>
            <br />
            <br />
            <Link href={"/login/loginTeacher"}> Go to Login Teacher Page ....</Link>

        </>
    )
}