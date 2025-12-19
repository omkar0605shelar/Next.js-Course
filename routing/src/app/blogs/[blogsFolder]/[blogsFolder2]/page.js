import React from 'react'

export async function generateMetadata({params}) {
  const {blogsFolder2} = await params;
  return({
    title: `Blog ${blogsFolder2} | Technical agency`
  })
} 

async function page({params}) {
  const {blogsFolder2} = await params;
  return (
    <div>blog {blogsFolder2}</div>
  )
}

export default page