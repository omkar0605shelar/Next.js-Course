"use client";

import { usePathname } from "next/navigation";

export default function NotFound() {
  const pathname = usePathname(); // "/blogs/1234"

  // split path and get last value
  const blogNo = pathname.split("/").pop();

  return (
    <>
      <h1>Blog Page not found at <strong>{blogNo}</strong></h1>
    </>
  );
}
