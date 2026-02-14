import React from "react";
import {
  AiFillLinkedin,
  AiFillGithub,
  AiFillInstagram,
  AiFillCopyrightCircle,
} from "react-icons/ai";

function Footer() {
  return (
    <>
      <div className="flex flex-col md:flex-row justify-between items-center w-2/3 mx-auto border-t-2 border-gray-500 mt-20 pb-12 select-none">
        <div className="flex flex-row items-center gap-x-4 text-black">
          <h2 className="text-black p-0 md:text-xl font-bold">
            Request a Feature/Report a Bug:
          </h2>
          <button className="bg-blue-500 text-white rounded-full px-6 py-2 text-sm font-semibold hover:bg-blue-600 hover:text-white hover:cursor-pointer transition-all duration-200">
            Report/Request
          </button>
        </div>
        <div className="flex justify-between items-center gap-x-8">
          <div className="flex flex-col gap-y-2 p-2 text-black">
            <h3
              className={"hover:text-blue-500 hover:cursor-pointer"}
            >
              Contact Us
            </h3>
            <h3
              className={"hover:text-blue-500 hover:cursor-pointer"}
            >
              About Us
            </h3>
            <h3
              className={"hover:text-blue-500 hover:cursor-pointer"}
            >
              Privacy Policy
            </h3>

          </div>
          <div className="flex flex-col gap-y-2 p-2 text-black">
            <AiFillLinkedin
              size={32}
              className={"hover:text-blue-500 hover:cursor-pointer"}
            />
            <AiFillGithub
              size={32}
              className={"hover:text-blue-500 hover:cursor-pointer"}
            />
            <AiFillInstagram
              size={32}
              className={"hover:text-blue-500 hover:cursor-pointer"}
            />

          </div>
        </div>
      </div>
      <div className="flex justify-center gap-x-2 text-black p-4 select-none">
        <div>2024 Ridesahare+</div>
        <div>
          <AiFillCopyrightCircle />
        </div>
      </div>
    </>
  );
}

export default Footer;
