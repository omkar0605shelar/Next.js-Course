import React from 'react'
import Link from 'next/link'
import Views from '../../../../components/Views';
import Comments from '../../../../components/Comments';
import Likes from '../../../../components/Likes';
import { Suspense } from 'react';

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
        <br />
        <Suspense fallback={<p>Loading views...</p>}>
          <Views></Views>
        </Suspense>
         
        <Suspense fallback={<p>Loading Likes...</p>}>
          <Likes></Likes>
        </Suspense>

        <Suspense fallback={<p> Loading Comments... </p>}>
          <Comments></Comments>
        </Suspense>
        <br />
      </div>
      
      <Link href={"/"}>Home</Link>
    </>  
  )
}

export default page