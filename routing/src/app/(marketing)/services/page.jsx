import React from "react";
import Link from "next/link";

export const dynamic = "force-dynamic";

function Services() {
  console.log("Services");
  return (
    <>
      <h1>Services</h1>
      <Link href={"/services/special-services"}>Special Services</Link>{" "}
      <Link href={"/"}>Home</Link>
    </>
  );
}

export default Services;
