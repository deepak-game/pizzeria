import pizzaData from "./pizzaData.js";

function MainContent() {
  return (
    <div
      style={{
        padding: "10px",
        border: "2px solid green",
        gap: "10px",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px,1fr))",
      }}
    >
      {pizzaData.map((pizzaEl) => (
        <Pizza key={pizzaEl.id} pizzaData={pizzaEl} />
      ))}
    </div>
  );
}

function Pizza({ pizzaData }) {
  return (
    <div
      style={{
        display: "flex",
        filter: "grayscale",
        opacity: 0.3,
      }}
    >
      <img
        src={pizzaData.photo}
        style={{
          height: "auto",
          maxWidth: "150px",
          objectFit: "cover",
        }}
      />
      <div style={{ fontWeight: "bold", marginLeft: "5px" }}>
        <h4 style={{ margin: 0 }}>{pizzaData.name}</h4>
        <h5 style={{ margin: "5px 0" }}>{pizzaData.ingredients}</h5>
        <h4 style={{ margin: 0 }}>${pizzaData.price}</h4>
      </div>
    </div>
  );
}

export default MainContent;
