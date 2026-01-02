import React from 'react'

const Response = async () => {

  const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=5',{
    next:{
       revalidate: 5000
    }
  })

  const data = await response.json();
  return (
    <>
      {
        data.map(({id,title,completed}) =>(
          <div className="post-card" key={id}>
            <input type="checkbox" checked={completed} readOnly />
            {title}
          </div>
        ))
      }
    </>
  )
}

export default Response