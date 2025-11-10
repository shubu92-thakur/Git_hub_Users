import React, { useState, useEffect } from 'react'
import './GithubUser.css'

const GithubUser = () => {
    const[user,setUser]=useState("");
    // console.log(user);
    const[result,setResult]=useState({});
    
   
    
    async function searchUser(username){
      let res= await fetch(`https://api.github.com/users/${username}`);
      // console.log(res);
      let finalRes=await res.json();
      // console.log(finalRes);
      setResult(finalRes) 
      
    }
    useEffect(() => {
      searchUser("mojombo")
    }, [])
    
  return (
    <div className='inPut'>
      <input type="text" value={user} onChange={(e)=>(setUser(e.target.value))} id='Bar' placeholder='Enter User Name'/>
      <button onClick={()=>searchUser(user)}  id='search'>Search</button>
      <div>
        {result ? <div>
            <div className='Avatar'>
            <img src={result.avatar_url} alt="" id='profileImg'/>
            <h3 className='name'>Name:{result.name || "No Name"}</h3>
            <h4 className='login'>{result.login}</h4>
            <p className='bio'>{result.bio || "No Bio"}</p>
            </div>
            <div className='Follow'>
            <p className='details'>Repo:{result.public_repos}</p>
            <p className='details'>Followers:{result.followers}</p>
            <p className='details'>Following:{result.following}</p>
            </div>
            <a href={result.html_url} id='goTo'>Go to Profile</a>

        </div>:<div>No User</div>}
      </div>

    </div>
  )
}

export default GithubUser

