import Link from 'next/link';
import React from 'react'

async function page({params}) {
  const {filePath} = await params;
  return (
    <>
      <div>FilePath: /{filePath?.join("/")}</div>{" "}
      <Link href={"/"}>Home</Link>
    </>
  )
}

export default page