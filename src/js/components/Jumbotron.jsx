import React from "react";

const Jumbotron = () => {
  return (
    <div className="container my-4">
      <div className="p-5 bg-light rounded-3">
        <h1 className="display-4">A Warm Welcome!</h1>
        <p className="lead">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ipsa, ipsam,
          eligendi, in quo sunt possimus non incidunt odit vero aliquid
          similique quaerat nam nobis illo aspernatur vitae fugiat numquam
          repellat.
        </p>
        <a className="btn btn-primary btn-lg" href="#">
          Call to action!
        </a>
      </div>
    </div>
  );
};

export default Jumbotron;