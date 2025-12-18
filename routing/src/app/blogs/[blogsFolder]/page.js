import React from 'react'

async function page({ params }) {
  console.log(await params)
  const {blogsFolder} = await params;
  return (
    <div>blog {blogsFolder}</div>
  )
}

export default page