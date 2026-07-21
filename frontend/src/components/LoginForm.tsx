"use client";


import {
useState
} from "react";


import {
useLogin
} from "@/hooks/useLogin";



export default function LoginForm(){


const loginMutation =
    useLogin();



const [username,setUsername]
=
useState("");



const [password,setPassword]
=
useState("");



function submit(
e:React.FormEvent
){

e.preventDefault();


loginMutation.mutate({

    username,

    password

});


}



return (

<form onSubmit={submit}>


<h1>
Login
</h1>



<input

placeholder="Username"

value={username}

onChange={
e=>setUsername(
e.target.value
)
}

/>



<input

type="password"

placeholder="Password"

value={password}

onChange={
e=>setPassword(
e.target.value
)
}

/>



<button>

{
loginMutation.isPending
?
"Loading..."
:
"Login"
}

</button>



</form>

);

}