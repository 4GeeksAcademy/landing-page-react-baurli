import React from "react";
import Navbar from "./Navbar.jsx";
import Jumbotron from "./Jumbotron.jsx";
import Card from "./Card.jsx";
import Footer from "./Footer.jsx";

const Home = () => {
  const cards = [
    {
      title: "Card title",
      text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sapiente esse necessitatibus neque.",
    },
    {
      title: "Card title",
      text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Explicabo magni sapiente, tempore debitis beatae culpa natus architecto.",
    },
    {
      title: "Card title",
      text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sapiente esse necessitatibus neque.",
    },
    {
      title: "Card title",
      text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Explicabo magni sapiente, tempore debitis beatae culpa natus architecto.",
    },
  ];

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />

      <main>
        <Jumbotron />

        <div className="container">
          <div className="row">
            {cards.map((card, index) => (
              <Card
                key={index}
                title={card.title}
                text={card.text}
                buttonLabel="Find Out More!"
                imgUrl="https://via.placeholder.com/500x325"
              />
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Home;