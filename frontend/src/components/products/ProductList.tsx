"use client";


import ProductCard 
from "./ProductCard";


import {
    useProducts
} from "@/hooks/useProducts";



export default function ProductList(){


    const {
        data,
        isLoading,
        error
    } = useProducts();



    if(isLoading){

        return (

            <p>
                Loading products...
            </p>

        );

    }



    if(error){

        return (

            <p>
                Failed to load products
            </p>

        );

    }



    return (

        <div

            className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-3
            gap-6
            "

            >


            {
                data?.map(
                    product => (

                        <ProductCard

                            key={
                                product.id
                            }

                            product={
                                product
                            }

                        />

                    )
                )
            }


        </div>

    );


}