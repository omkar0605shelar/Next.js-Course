import React from 'react'

async function Views() {
  await new Promise((resolve) =>{
    setTimeout(resolve, 3000);
  })
  return (
    <div>10K views</div>
  )
}

export default Views