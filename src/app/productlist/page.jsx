"use client"
import { useEffect, useState } from "react"
import './product.css'
export default function Fetch() {

    const [product, setProducts] = useState([]);

    useEffect(() => {
        const getData = async () => {

            const resp = await fetch("https://jsonplaceholder.typicode.com/posts");
            const data = await resp.json();
            console.log(data);
            setProducts(data)

        };

        getData();

    }, [])
    return (
        <>

            <h1> This is Fetch Api Componets...</h1>
            {
                product.map((item) => {
                    console.log(item);
                    return <div className="container">
                        <h2>{item.title}</h2>
                        <h4>{item.body}</h4>
                    </div>

                })
            }


        </>
    )
}