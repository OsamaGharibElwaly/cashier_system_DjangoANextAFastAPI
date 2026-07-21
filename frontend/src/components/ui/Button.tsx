interface Props {

    children: React.ReactNode;

    onClick?:()=>void;

    type?:
    "button" | "submit";

}



export default function Button({

    children,

    onClick,

    type="button"

}:Props){


    return (

        <button

            type={type}

            onClick={onClick}

            className="
                bg-red-500
                hover:bg-red-600
                text-white
                font-medium
                px-4
                py-2
                rounded-lg
                transition
            "

        >

            {children}

        </button>

    );


}