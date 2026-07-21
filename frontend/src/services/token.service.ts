const ACCESS_TOKEN =
    "access";


const REFRESH_TOKEN =
    "refresh";



export function saveTokens(
    access:string,
    refresh:string
){

    localStorage.setItem(
        ACCESS_TOKEN,
        access
    );


    localStorage.setItem(
        REFRESH_TOKEN,
        refresh
    );

}



export function getAccessToken(){

    return localStorage.getItem(
        ACCESS_TOKEN
    );

}



export function removeTokens(){

    localStorage.removeItem(
        ACCESS_TOKEN
    );


    localStorage.removeItem(
        REFRESH_TOKEN
    );

}