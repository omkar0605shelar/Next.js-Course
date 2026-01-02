import React from 'react'

async function Likes() {
  await new Promise((resolve) => {
    setTimeout(resolve, 3000);
  })
  return (
    <div>10K Likes</div>
  )
}

export default Likes