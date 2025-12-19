import React from 'react'

async function page({params}) {
  const {filePath} = await params;
  return (
    <div>FilePath: /{filePath?.join("/")}</div>
  )
}

export default page