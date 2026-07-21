import Link from "next/link";


export default function Navbar() {


    return (

        <nav

            className="
                bg-gray-900
                text-white
                px-6
                py-4
                flex
                justify-between
                items-center
            "

        >

            <h2
                className="
                    font-bold
                    text-xl
                "
            >

                Cashier System

            </h2>



            <div

                className="
                    flex
                    gap-5
                "

            >

                <Link href="/">

                    Products

                </Link>



                <Link href="/login">

                    Login

                </Link>


            </div>


        </nav>

    );

}