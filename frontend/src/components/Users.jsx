import { useEffect, useState } from 'react';
function Users () {
	const [data, setData] = useState([]);
	useEffect(()=> {
		fetchData();
	}, [])
	const fetchData = async ()=>{
		const res = await fetch('http://localhost:5000/users');
		if (res.ok){
			const data = await res.json();
			setData(data);
		}
	}; 
	return (
	    <div>
	      <h1>Users</h1>
	      {data.map((user) => (
		<div key={user.id}>
		  <p>{user.name}</p>
		  <p>{user.email}</p>
		</div>
	      ))}
	    </div>
	  );
}
export default Users;