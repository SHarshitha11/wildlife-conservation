import React from "react";

function Profile(props) {
  return (
    <div className="card">

      <img src={props.image} alt={props.name} />

      <div className="card-content">
        <h2>{props.name}</h2>

        <p>{props.status}</p>
      </div>

    </div>
  );
}

export default Profile;