"use client";


import Card 
from "@/components/ui/Card";


import Button 
from "@/components/ui/Button";


import {

    useDeleteProduct

} from "@/hooks/useProducts";



import {

    Product

} from "@/types/product";





interface Props {

    product:Product;

}





export default function ProductCard({

    product

}:Props){



    const deleteMutation =
        useDeleteProduct();




    function handleDelete(){


        deleteMutation.mutate(

            product.id

        );


    }




    return (

        <Card>


            <div

                className="
                    space-y-4
                "

            >



                <div>


                    <h2

                        className="
                            text-xl
                            font-bold
                            text-gray-800
                        "

                    >

                        {product.name}


                    </h2>



                    <p

                        className="
                            text-gray-500
                        "

                    >

                        {product.description}


                    </p>


                </div>





                <div

                    className="
                        flex
                        justify-between
                        items-center
                    "

                >


                    <span

                        className="
                            text-2xl
                            font-bold
                            text-green-600
                        "

                    >

                        ${product.price}

                    </span>



                    <span

                        className="
                            bg-blue-100
                            text-blue-700
                            px-3
                            py-1
                            rounded-full
                            text-sm
                        "

                    >

                        {product.category}


                    </span>


                </div>





                <Button

                    onClick={handleDelete}

                >

                    {
                        deleteMutation.isPending

                        ?

                        "Deleting..."

                        :

                        "Delete"

                    }


                </Button>



            </div>



        </Card>

    );


}