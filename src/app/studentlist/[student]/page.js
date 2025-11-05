
"use client"
export default function  Student(params) {
     console.log(params)
    return (
        <>
            <h1> Student Details </h1>
             <h3> Name : {params.Student} </h3>
           
        </>
    )
}