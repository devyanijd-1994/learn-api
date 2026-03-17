import {useState, useEffect} from "react"
import axios from "axios"

function App(){
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");

 useEffect(() => {
  // Get Users
  axios.get("http://localhost:5000/users")
  .then(res => setUsers(res.data))
 },[])

//  Post Users
  const addUser = () => {
    axios.post("http://localhost:5000/users",{
      name : name
    })
    .then(res => {
      setUsers([...users, res.data]); //UI Update
      setName(""); //clear input
    })
    .catch(err => {
    console.log("Error:", err);
  });
  };
  return (
    <div>
      <h1>Users List</h1>

      {/* input */}
      <input 
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter Name"
      />

      <button onClick={addUser}>Add User</button>

      {/* List */}
      {users.map(user => (
        <p key={user.id}>{user.name}</p>
      ))}
    </div>
  );
}

export default App