

export default function getStaticProps() {
    return {

        props: { name: "Premkumar Savale.." }
    }
}

export default function About({ name }) {
    return (
        <>
            <h1> {name} </h1>
        </>
    )
}

