import React from "react";

const Header = () => {
  return (
    <>
      <div className="navSection">
        <div className="left">Shopping Mall</div>
        <div className="centre">
          <ul>
            <li>Woman</li>
            <li>Men</li>
            <li>Children</li>
            <li>Beauty</li>
          </ul>
        </div>
        <div className="search">
          <input type="text" placeholder="Search......" />
        </div>
        <div className="right">
          <div className="sign">Signup / Signin</div>
          <div className="cart">Cart</div>
        </div>
      </div>
    </>
  );
};

export default Header;
