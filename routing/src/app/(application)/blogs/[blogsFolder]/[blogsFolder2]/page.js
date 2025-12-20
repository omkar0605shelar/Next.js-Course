import { notFound } from 'next/navigation';
import React from 'react'

export async function generateMetadata({params}) {
  const {blogsFolder2} = await params;
  return({
    title: `Blog ${blogsFolder2} | Technical agency`
  })
} 

async function page({params}) {
  console.log("Blogs page 2");
  const {blogsFolder2} = await params;
  if(blogsFolder2 === 'test'){
    notFound();
  }
  return (
    <div>blog: {blogsFolder2}</div>
  )
}

export default page