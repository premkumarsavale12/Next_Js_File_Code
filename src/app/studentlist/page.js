import Link from "next/link";

export default function StudentList() {
    return (
        <>
            <h1> Student List </h1>
            <ul>
                <li>
                    <Link href={"/studentlist/premkumar"}>Premkumar </Link>
                </li>
                <li>
                    <Link href={"/studentlist/vaibhav"}>Vaibhav  </Link>
                </li>
                <li>
                    <Link href={"/studentlist/ankit"}>Ankit </Link>


                </li>
                <li>

                    <Link href={"/studentlist/atul"}>Atul </Link>
                </li>
                <li>
                    <Link href={"/studentlist/abhay"}>Abhay </Link>
                </li>
                <li>
                    <Link href={"/studentlist/ajay"}>Ajay </Link>
                </li>
            </ul>
        </>
    )
}