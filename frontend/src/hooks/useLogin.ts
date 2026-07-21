"use client";


import {
    useMutation
} from "@tanstack/react-query";


import {
    login
} from "@/services/auth.service";


import {
    useRouter
} from "next/navigation";



interface LoginData {

    username: string;

    password: string;

}



export function useLogin() {


    const router = useRouter();



    return useMutation({

        mutationFn: (
            data: LoginData
        ) => login(data),



        onSuccess: (
            data
        ) => {


            console.log(
                "Login success",
                data
            );



            localStorage.setItem(
                "access",
                data.access
            );



            localStorage.setItem(
                "refresh",
                data.refresh
            );



            router.push("/");


        },



        onError: (
            error
        ) => {


            console.log(
                "Login failed",
                error
            );


        }


    });


}