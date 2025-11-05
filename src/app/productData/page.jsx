import Product from "./product";

async function productList() {
    let data = await fetch("https://jsonplaceholder.typicode.com/posts");

    data = await data.json();
    return data;




}

export default async function Page() {

    let product = await productList();
    console.log(product)
    return (
        <>
            <h1> This is Server Concept ...</h1>
            {
                product.map((item) => {
                    return <div className="container">
                        <h3> {item.title}</h3>
                        <h5> {item.body}</h5>

                        <Product />
                    </div>
                })
            }


        </>
    )
}

