import Link from "next/link";

export default function LoginStudent() {
    return (
        <>
            <h1> This is Login Student page .....</h1>
             <Link href={"/login"}> Go to Login Page </Link>
           
        </>
    )
}