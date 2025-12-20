import React from 'react'
import Link from 'next/link'

function page() {
  return (
    <>
      <div>Blogs page</div>{" "}
      <Link href={"/"}>Home</Link>
    </>  
  )
}

export default page