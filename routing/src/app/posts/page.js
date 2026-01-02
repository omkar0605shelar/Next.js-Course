"use client"

import { useState, useEffect } from "react";

const page = () => {

  const [posts, setPosts] = useState([])

  useEffect(() => {
    async function fetchPosts() {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts')

      const data = await response.json();
      setPosts(data);

    }

    fetchPosts()
  }, [])
  return (
    <div className="post-container">
      {
        posts.map(({id,title, body}) =>(
          <div className="post-card" key={id}>
          
            {id}<h2>{title}</h2>
            <p> {body} </p>
          </div>
        ))
      }
    </div>
  )
}
 
export default page