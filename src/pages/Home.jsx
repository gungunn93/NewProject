
import Card from "../components/Card";

function Home() {
  return (
    <div className="Home">
      <h1>Welcome to React</h1>

      <p>My first React application using Vite</p>

      <Card
        title="React JS"
        description="A JavaScript library for building user interfaces."
      />
    </div>
  );
}

export default Home;
