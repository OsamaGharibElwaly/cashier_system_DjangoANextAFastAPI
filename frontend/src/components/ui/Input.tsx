interface InputProps {

    name: string;

    placeholder?: string;

    type?: string;

    value: string;

    onChange: (
        e: React.ChangeEvent<HTMLInputElement>
    ) => void;

}


export default function Input({

    name,

    placeholder,

    type = "text",

    value,

    onChange

}: InputProps) {


    return (

        <input

            name={name}

            type={type}

            placeholder={placeholder}

            value={value}

            onChange={onChange}

            className="
                border
                rounded-lg
                px-3
                py-2
                w-full
                focus:outline-none
                focus:ring-2
                focus:ring-blue-500
            "

        />

    );

}