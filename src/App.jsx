

import './App.css'
import Counter from './Counter';
import Batsman from './Batsman';
import User from './User';
import { Suspense } from 'react';
import Friends from './Friends';
import Players from './Players';

function App() {
  function handleClick(){
    alert('i am clicked')
  }

  const handleClick3 =(num)=>{
   num = num +5;
    alert(num);

  }

  // function useState(initialValue){
  //   let state = initialValue;
  //   function setState(newValue){
  //     state = newValue;

  //   }
  //   return [state, setState];
  // }

  const fetchUsers = fetch('https://jsonplaceholder.typicode.com/users')
  .then(res=>res.json());

  const fetchFriends = async()=>{
    const res = await fetch('https://jsonplaceholder.typicode.com/users')
    return res.json();
  }
  const friendsPromise = fetchFriends();
  return (
    <>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={handleClick}>Click Me1</button>
        <button onClick={()=>alert('again click')}>Click Me2</button>
        <button onClick={()=>handleClick3(5)}>Click 3</button>

      </div>
      <Counter></Counter>
      <Batsman></Batsman>
      <Suspense fallback={<h3>loading.....</h3>}>
      <User fetchUsers={fetchUsers}></User>
      </Suspense>
      <Suspense fallback={<h3>Loading....</h3>}>
      <Friends friendsPromise={friendsPromise}></Friends>
      </Suspense>
      <Players></Players>

    </>
  )
}

export default App
