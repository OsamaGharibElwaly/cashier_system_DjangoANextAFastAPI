import Navbar from "@/components/layout/Navbar";

import Container from "@/components/layout/Container";

import PageHeader from "@/components/layout/PageHeader";

import CreateProductForm from "@/components/products/CreateProductForm";

import ProductList from "@/components/products/ProductList";


export default function Home() {


    return (

        <>

            <Navbar />


            <Container>


                <PageHeader

                    title="Products"

                    description="
                        Manage your products inventory
                    "

                />



                <div

                    className="
                        space-y-8
                    "

                >


                    <CreateProductForm />


                    <ProductList />


                </div>


            </Container>


        </>

    );

}