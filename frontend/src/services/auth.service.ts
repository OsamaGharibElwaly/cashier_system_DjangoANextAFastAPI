import {
    apiFetch
} from "./api";



interface LoginResponse {

    access:string;

    refresh:string;

}



export function login(
    data:{
        username:string;
        password:string;
    }
){


    return apiFetch<LoginResponse>(
        "/auth/login/",
        {

            method:"POST",


            headers:{

                "Content-Type":
                "application/json"

            },


            body:JSON.stringify(data)

        }
    );


}