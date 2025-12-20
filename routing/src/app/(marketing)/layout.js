export default function ({ children }) {
  return (
    <>
      <header style={{background: "red"}}>Header (Marketing)</header>
      {children}
      <footer style={{background: "teal"}}>Footer (Marketing)</footer>
    </>  
  );
}