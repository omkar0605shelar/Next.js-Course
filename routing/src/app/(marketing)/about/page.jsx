import React from 'react'
import Link from 'next/link'

function About() {
  console.log("About page");
  return (
    <>
      <h1>About page</h1>
      <Link href={"/"}>Home </Link>
    </>
  )
}

export default About