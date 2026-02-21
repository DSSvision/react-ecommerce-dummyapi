import React from "react";

export default function Header() {
  return (
    <nav
      style={{
        display: "flex",
        position: "fixed", //static, absolute sticky relative
        top: "0",
        left: "0",
        flexDirection: "row",
        width: "100%",
        background: "blue",
        height: "4rem",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          width: "100%",
          background: "red",
          justifyContent: "space-evenly",
        }}
      >
        <div>
          <img src="" alt="" />
        </div>
        <ul
          style={{
            display: "flex",
            flexDirection: "row",
            listStyleType: "none",
          }}
        >
          <li className="List">Home</li>
          <li className="List">Products</li>
          <li className="List">About</li>
          <li className="List">Contact</li>
        </ul>

        <div
          style={{
            marginTop: "10px",
          }}
        >
          <span>SignIn</span>
          <span>SignUp</span>
        </div>
      </div>
    </nav>
  );
}
