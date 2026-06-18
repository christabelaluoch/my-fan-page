export default function About() {
  return (
    <div 
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        padding: "60px 20px"
      }}
    >
      <h1 style={{ color: "#228b22" }}>About this page</h1>
      <p style={{ maxWidth: "500px", lineHeight: "1.6" }}>
        Hi! I'm Bells, welcome to my page!
        <br />
        Let's get to know each other and find more exciting cartoons to watch.
      </p>
    </div>
  );
}

