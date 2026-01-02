export const metadata = {
  title: "Posts"
}

const layout = ({ children }) => {
  return (
    <>
      <header style={{background: "teal"}}>Header of posts</header>
      {children}
      <footer style={{background: "pink"}}>Footer of posts</footer>
    </>
  );
};

export default layout;
