import CreateProductForm 
from "./CreateProductForm";


import ProductList 
from "./ProductList";



export default function ProductSection(){


    return (

        <section

            className="
                space-y-8
            "

        >


            <CreateProductForm />


            <ProductList />


        </section>

    );


}