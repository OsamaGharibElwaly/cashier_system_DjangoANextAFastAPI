"use client";


import {

    useState

} from "react";


import {

    useCreateProduct

} from "@/hooks/useProducts";




export default function CreateProductForm(){



    const mutation =
        useCreateProduct();




    const [name,setName] =
        useState("");



    const [description,setDescription] =
        useState("");



    const [price,setPrice] =
    useState<number>(0);



    const [category,setCategory] =
        useState("");





    function submit(

        e:React.FormEvent

    ){


        e.preventDefault();



        mutation.mutate({


            name,


            description,


            price,


            category



        });



        setName("");

        setDescription("");

        setPrice(0);

        setCategory("");



    }





    return (


        <form

            onSubmit={submit}

        >


            <input

                placeholder="Name"

                value={name}

                onChange={

                    e=>

                    setName(
                        e.target.value
                    )

                }

            />



            <input

                placeholder="Description"

                value={description}

                onChange={

                    e=>

                    setDescription(
                        e.target.value
                    )

                }

            />



            <input

                placeholder="Price"

                value={price}

                onChange={

                    e=>

                    setPrice(
                    Number(e.target.value)
                )

                }

            />



            <input

                placeholder="Category"

                value={category}

                onChange={

                    e=>

                    setCategory(
                        e.target.value
                    )

                }

            />




            <button

                type="submit"

            >

            {

                mutation.isPending

                ?

                "Creating..."

                :

                "Create Product"

            }


            </button>



        </form>


    );

}