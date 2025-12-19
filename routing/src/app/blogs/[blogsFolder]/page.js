import React from 'react'

export async function generateMetadata({params}) {

  const {blogsFolder} = await params;
  return {
    title: `Blog ${blogsFolder} | Technical Agency`
  }
}

async function page({ params }) {
  console.log(await params)
  const {blogsFolder} = await params;
  return (
    <div>blog {blogsFolder}</div>
  )
}

export default page