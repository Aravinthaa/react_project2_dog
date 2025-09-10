

import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import dog1 from"./assests/img/dog1.jpg"
import dog2 from"./assests/img/dog2.jpg"
import dog3 from"./assests/img/dog3.jpg"
import dog4 from"./assests/img/dog4.jpg"
import dog5 from"./assests/img/dog5.jpg"
import dog6 from"./assests/img/dog6.jpg"

function DogCard({ img, title }) {
  return (
    <div className="card">
      <img src={[dog1]} alt={title} className="dog-img" />
      <p className="title">{title}</p>
    </div>
  );
}

function App() {
  const dogs = [
    {
      img: {dog1}, // replace with real dog images
      title: "Julie's Rabbit Ears",
    },
    {
      img: {dog2},
      title: "The Innocent Look",
    },
    {
      img: {dog3},
      title: "Big Eyed Buggy",
    },
    {
      img: {dog4},
      title: "The Saint Doggo",
    },
    {
      img:{dog5},
      title: "Big Eyed Buggy",
    },
    {
      img: {dog6},
      title: "The Innocent Look",
    },
    {
      img: {dog1},
      title: "The Saint Doggo",
    },
    {
      img: {dog1},
      title: "Julie's Rabbit Ears",
    },
  ];

  return (
    <div className="gallery">
      {dogs.map((dog, index) => (
        <DogCard key={index} img={dog.img} title={dog.title} />
      ))}
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);



