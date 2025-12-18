import React from 'react'

async function page({params}) {
  const {blogsFolder2} = await params;
  return (
    <div>blog {blogsFolder2}</div>
  )
}

export default page