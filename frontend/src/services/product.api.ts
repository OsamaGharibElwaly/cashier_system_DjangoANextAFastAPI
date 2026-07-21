import {
    apiFetch
} from "./api";


import {
    Product
} from "@/types/product";



export function getProducts(){

    return apiFetch<Product[]>(
        "/products/"
    );

}



export function createProduct(
    data:any
){

    return apiFetch<Product>(
        "/products/",
        {

            method:"POST",

            headers:{

                "Content-Type":
                "application/json"

            },

            body:
            JSON.stringify(data)

        }
    );

}



export function deleteProduct(
    id:number
){

    return apiFetch<void>(
        `/products/${id}/`,
        {

            method:"DELETE"

        }
    );

}