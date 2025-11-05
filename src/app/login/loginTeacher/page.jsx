import Link from "next/link";

export default function LoginTeacher() {
    return (
        <>

            <h2> This is a LoginTeacher Page ....</h2>
            <Link href={"/login"}> Go to Login Page ...</Link>
        </>
    )
}