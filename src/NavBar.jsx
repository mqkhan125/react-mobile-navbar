import React, { useState } from "react";
import { AiOutlineMenuFold } from "react-icons/ai";


const NavBar = () => {
  const [mobileView, setMobileView] = useState(false);

  return (
    <>
      <nav className="w-full bg-[#375f5e] flex justify-between items-center px-[1rem] py-[2rem]">
        <h1 className="text-2xl font-bold">Logo</h1>
        <div className="flex gap-9 items-center text-lg font-medium max-[720px]:hidden">
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Serivce</a>
          <a href="#">Page</a>
          <a href="#">Contact</a>
        </div>
        <div className="flex gap-5 items-center text-3xl">
          <span>💻</span>
          <span>💻</span>
          <span>
            {" "}
            <AiOutlineMenuFold
              className="min-[720px]:hidden text-3xl font-bold"
              onClick={() => setMobileView(!mobileView)}
            />
          </span>
        </div>

        {/* Mobile View  */}

        <div
          className={`absolute top-0 left-0 h-screen w-[20rem] bg-[#2e2c2c] flex flex-col text-lg ${
            mobileView ? "translate-0" : "-translate-[100%]"
          } transition-all duration-300`}
        >
          <button
            className="absolute top-[1rem] right-[1rem] bg-[#242424] p-3 rounded-2xl"
            onClick={() => setMobileView(false)}
          >
            ❌
          </button>
          <a
            href="#"
            className="hover:bg-[#272323] mt-[5rem] p-5 flex justify-center items-center "
          >
            Home
          </a>
          <a
            href="#"
            className="hover:bg-[#272323] p-5 flex justify-center items-center "
          >
            About
          </a>
          <a
            href="#"
            className="hover:bg-[#272323] p-5 flex justify-center items-center "
          >
            Serivce
          </a>
          <a
            href="#"
            className="hover:bg-[#272323] p-5 flex justify-center items-center "
          >
            Page
          </a>
          <a
            href="#"
            className="hover:bg-[#272323] p-5 flex justify-center items-center "
          >
            Contact
          </a>
        </div>
      </nav>
    </>
  );
};

export default NavBar;
