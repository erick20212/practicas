export default function Screen1(){
    return (
    <div style={{
      background: "linear-gradient(45deg, red, blue)",
      height: "100vh",
      width: "100vw",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      flexDirection: "column",
      fontSize: "2rem",
      color: "white",
      textShadow: "3px 3px 6px rgba(0,0,0,0.5)",
      boxShadow: "0 8px 20px rgba(0,0,0,0.3)"
    }}>
      <p>Welcome to Screen 1 🎯</p>
    </div>
  );
}