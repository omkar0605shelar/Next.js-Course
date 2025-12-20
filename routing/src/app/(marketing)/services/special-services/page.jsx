import React from 'react'
import Link from 'next/link'

function special_services() {
  return (
    <>
      <h1>special_services</h1>
      <Link href="/services">Services</Link>{" "}
      <Link href={"/"}>Home</Link>
    </>
  )
}

export default special_services