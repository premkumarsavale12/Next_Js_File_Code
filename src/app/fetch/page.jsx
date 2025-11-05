
async function productList() {
    let data = await fetch(" https://jsonplaceholder.typicode.com/posts");
    data = await data.json();
    return data;

}

export default async function page() {
    let product = await productList();
    console.log(product);


    return (  
        
        <>

            <h1> This is Server side components for calling Api...</h1>

            {
                product.map((item) => {
                    return <div className="contianer">

                        <h3> {item.title}</h3>
                        <h4>{item.body}</h4>
                    </div>
                })
            }

        </>
    )
}