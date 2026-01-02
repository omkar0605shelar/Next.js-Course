import React from 'react'
import Link from 'next/link'
import Comments from '../../../../components/Comments';

function About() {
  console.log("About page");
  return (
    <>
      <h1>About page</h1>
      <Comments></Comments>
      <Link href={"/"}>Home </Link>
    </>
  )
}

export default About