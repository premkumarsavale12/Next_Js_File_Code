'use client'
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AboutPage() {
    const router = useRouter();

    return (
        <>
            <h1> This is About Page .....</h1>
            <Link href={"/"}> Go to Home Page...</Link>
            <br />
            <br />
            <button onClick={() => router.push("/")}> Go to Home Page...</button>
            <br />
            <br />
            <Link href={"/about/aboutCollege"}> Go to aboutCollege Page...</Link>
            <br />
            <br />
            <Link href={"/about/aboutStudent"}> Go to aboutStudent Page ...  </Link>
        </>
    )
}