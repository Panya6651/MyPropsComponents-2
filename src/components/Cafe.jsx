import React from "react";

const Cafe = (props) => {
  return (
    <>
      <div className="card-h-100 shadow-sm card highlight-card">
      
        <div className="ratio ratio-16x9">
          <img
            src={props.img}
            alt=""
            className="card-img-top object-fit-cover"
          /> 
        </div>
        <div className="card highlight-card">
          <h5 className="card-title">{props.title}</h5>
          <p className="card-tetx">{props.op}</p>
        </div>
        <div className="card-footer text-center card highlight-card">
          <button className="btn btn-primary">รายละเอียด</button>
        </div>
      </div>
    </>
  );
};

export default Cafe;
