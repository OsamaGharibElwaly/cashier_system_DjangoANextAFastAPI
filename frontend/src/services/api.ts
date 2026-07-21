const API_URL = "http://localhost:8000/api";


export async function apiFetch<T>(

    url: string,

    options: RequestInit = {}

): Promise<T> {


    const token =
        typeof window !== "undefined"
            ?
            localStorage.getItem("access")
            :
            null;



    const response = await fetch(

        API_URL + url,

        {


            ...options,


            headers: {


                "Content-Type":
                "application/json",



                ...(token && {

                    Authorization:
                    `Bearer ${token}`

                }),



                ...options.headers


            }


        }

    );




    if(!response.ok){


        const error =
            await response.text();


        console.log(
            "API ERROR:",
            error
        );


        throw new Error(
            error ||
            "API Error"
        );


    }




    // DELETE returns 204

    if(response.status === 204){

        return null as T;

    }



    return response.json();

}