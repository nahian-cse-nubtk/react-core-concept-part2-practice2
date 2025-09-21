import { use } from "react";

export default function User({fetchUsers}){
const users = use(fetchUsers);
// console.log(users.length);
return(
    <div className="card">
        <h3>user: {users.length}</h3>
    </div>
)
}