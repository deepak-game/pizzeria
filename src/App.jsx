import MainContent from "./pizza.jsx";

function App() {
  return (
    <div>
      <Header />
      <MainContent />
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <div
      style={{
        margin: "10px 0",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        border: "1px solid red",
      }}
    >
      <h1 style={{ color: "red", margin: "2px" }}>Pizzeria Complex</h1>
      <h2 style={{ color: "blue", fontStyle: "italic", margin: "2px" }}>
        We have all kind of pizza, starting from simple vegetable like spinach,
        corn with non-veg having fish, chicken
      </h2>
      <h1
        style={{
          textTransform: "uppercase",
          margin: "10px 0",
          borderTop: "5px solid red",
          borderBottom: "5px solid red",
        }}
      >
        Our Menu
      </h1>
    </div>
  );
}

function Footer() {
  let currentHour = new Date().getHours();

  return (
    <div
      style={{
        margin: "10px  0",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        border: "1px solid green",
      }}
    >
      <p style={{ fontFamily: "sans-serif", color: "blue", margin: "5px" }}>
        We are open, please order some pizza, we deliver within 30minutes.
      </p>
      {currentHour > 10 && currentHour < 23 ? (
        <button
          style={{
            backgroundColor: "orange",
            fontSize: "15px",
            border: "none",
            padding: "5px",
            borderRadius: "5px",
            width: "120px",
          }}
        >
          Order Now
        </button>
      ) : (
        <h1>We are working on... please visit later</h1>
      )}
    </div>
  );
}

export default App;
