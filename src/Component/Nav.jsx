import React from "react";

const Nav = () => {
  return (
    <div>
      <nav className="h-14 border-2 border-black w-screen flex flex-row ">
        <div className="w-1/2 h-4xl border-2 border-red-600 flex flex-row gap-4 justify-between">
          <div>😍</div>
          <div>
            <a href="">Home</a>
            <a href="">Featured</a>
            <a href="">Products</a>
            <a href="">New</a>
          </div>
          <div className="w-20 h-4xl border-2 border-black">
            <div>☀️</div>
            <div>👜</div>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Nav;
