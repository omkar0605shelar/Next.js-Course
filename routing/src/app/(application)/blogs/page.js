import React from 'react'
import Link from 'next/link'
export const dynamicParams = true;
function page() {
  console.log("Blogs page ");
  return (
    <>
      <div>Blogs page</div>{" "}
      {" "}
      <Link href={"/blogs/1"}>Blog 1</Link>
      {" "}
      <Link href={"/blogs/2"}>Blog 2</Link>
      {" "}
      <Link href={"/blogs/3"}>Blog 3</Link>
      <div className='blog-links'>
      </div>
      
      <Link href={"/"}>Home</Link>
    </>  
  )
}

export default page