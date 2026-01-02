import React from 'react'
import Link from 'next/link'
import Likes from '../../../../components/Likes';
import Views from '../../../../components/Views';
import Comments from '../../../../components/Comments';

function About() {
  console.log("About page");
  return (
    <>
      <h1>About page</h1>
      <Likes></Likes>
      <Views></Views>
      <Comments></Comments>
      <Link href={"/"}>Home </Link>
    </>
  )
}

export default About