import { notFound } from 'next/navigation';
import React from 'react'

export async function generateMetadata({params}) {
  const {blogsFolder} = await params;
  return {
    title: `Blog ${blogsFolder} | Technical Agency`
  }
}

export async function generateStaticParams(){
  const response = await fetch("https://jsonplaceholder.typicode.com/todos");
  const data = await response.json();
  return data.map(({id})=>({blogsFolder: `${id}`}))
}

export const dynamicParams = true;
export const revalidate = 1;

async function page({ params }) {
  console.log("blogs page 3");
  console.log(await params)
  const {blogsFolder} = await params;
  const regex = /^[A-Za-z]+$/;
  if (regex.test(blogsFolder)) {
    notFound();
  }
  return (
    <>
      <div>blog: {blogsFolder}</div>
      <div>Date: {new Date().toLocaleString()}</div>
    </>
  )
}

export default page