import React from "react";

const Card = ({ title, text, buttonLabel, imgUrl }) => {
  return (
    <div className="col-12 col-sm-6 col-lg-3 mb-4">
      <div className="card h-100">
        <img
          src={imgUrl}
          className="card-img-top"
          alt="Card"
          style={{ objectFit: "cover" }}
        />
        <div className="card-body text-center">
          <h5 className="card-title">{title}</h5>
          <p className="card-text">{text}</p>
        </div>
        <div className="card-footer bg-white text-center">
          <a href="#" className="btn btn-primary">
            {buttonLabel}
          </a>
        </div>
      </div>
    </div>
  );
};

export default Card;