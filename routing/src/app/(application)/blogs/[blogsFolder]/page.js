import { notFound } from 'next/navigation';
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
  const regex = /^[A-Za-z]+$/;
  if (!regex.test(blogsFolder)) {
    notFound();
  }
  return (
    <div>blog {blogsFolder}</div>
  )
}

export default page