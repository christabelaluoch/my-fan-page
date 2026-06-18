export default function Hero({ title, tagline }) {
  return (
    <header className="hero"
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        padding: "40px 20px"
      }}
    >
    
      <h1>{title}</h1>
      <p>{tagline}</p>
    </header>
  );
}
