export const metadata = {
  title: "Todos"
}

const layout = ({ children }) => {
  return (
    <>
      <header style={{background: "teal"}}>Header of todos</header>
      {children}
      <footer style={{background: "pink"}}>Footer of todos</footer>
    </>
  );
};

export default layout;
