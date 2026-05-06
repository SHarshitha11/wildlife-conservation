import React from "react";
import Profile from "./Profile";

import tiger from "../images/tiger.jpg";
import rhino from "../images/rhino.jpg";
import snowleopard from "../images/snowleopard.jpg";

export function Gallery() {
  return (
    <div style={styles.container}>

      <Profile
        name="Bengal Tiger"
        image={tiger}
        status="Endangered – fewer than 3,000 remain in the wild globally"
      />

      <Profile
        name="Indian One-Horned Rhinoceros"
        image={rhino}
        status="Vulnerable – protected in Kaziranga National Park"
      />

      <Profile
        name="Snow Leopard"
        image={snowleopard}
        status="Vulnerable – found in Himalayan ranges, threatened by poaching"
      />

    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    flexWrap: "wrap"
  }
};

export default Gallery;