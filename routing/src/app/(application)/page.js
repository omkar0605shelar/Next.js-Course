import Link from "next/link";
import ComponentPage from "../_components/page";

export default async function Home({params, searchParams}) {
  console.log(await searchParams);
  return (
    <>
      <h1>Welcome to home</h1>
      <ComponentPage></ComponentPage>
      <Link href="/about">About </Link><br />
      <Link href={"/services"}>Services</Link>
      {" "}
      <Link href={"/contact"}>Contact</Link>
      {" "}
      <Link href={"/blogs"}>Blogs</Link>
      {" "}
      <Link href={"/files"}>Files</Link>
      {" "}
      <Link href={"/posts"}>Posts</Link>
      {" "}
      <Link href={"/todos"}>Todos</Link>
    </>
  );
}
 