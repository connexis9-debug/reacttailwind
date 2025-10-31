import React from "react";
import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";

function Homeherosection1() {
  const [open, setOpen] = useState(false);
  const [open1, setOpen1] = useState(false);
  const images=[
    "/public/images/Frame 560.png",
    "/public/images/Frame 684.png",
    "/public/images/Frame 560.png",
    "/public/images/Frame 684.png",
  ];






  // current index state
  const [currentIndex, setCurrentIndex] = useState(0);

  // click hone par next image dikhani
  const handleClick = () => {
    // next index nikal lo
    const nextIndex = (currentIndex + 1) % images.length;
    setCurrentIndex(nextIndex);
  };




  return (
    <>
      <section>
        <div className=" px-24 py-8 grid grid-cols-4   ">
          <div className="col-span-1">
            <div className="w-[250px]  mt-6  ">
              <div
                className="flex items-center gap-[60px] pb-2 "
                onClick={() => setOpen(!open)}
              >
                <span className="font-[16px] text-black">Women's Fashion</span>
                <FaChevronDown
                  className={`text-zinc-950 transition-transform duration-300 ${
                    open ? "rotate-0" : "-rotate-90"
                  }`}
                />
              </div>

              {open && (
                <div className="px-6 pb-3 text-gray-700  ">
                  <ul className="space-y-2">
                    <li>
                      <a
                        href="#"
                        className="hover:text-pink-600 cursor-pointer block"
                      >
                        Dresses
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="hover:text-pink-600 cursor-pointer block"
                      >
                        Shoes
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="hover:text-pink-600 cursor-pointer block"
                      >
                        Bags
                      </a>
                    </li>
                  </ul>
                </div>
              )}
            </div>

            <div className="w-[250px]    ">
              <div
                className="flex items-center gap-[82px] pb-2 "
                onClick={() => setOpen1(!open1)}
              >
                <span className="font-[16px] text-black">
                  <a href="#">Men's Fashion</a>
                </span>
                <FaChevronDown
                  className={`text-zinc-950 transition-transform duration-300 ${
                    open ? "rotate-0" : "-rotate-90"
                  }`}
                />
              </div>

              {open && (
                <div className="px-6 pb-3 text-gray-700  ">
                  <ul className="space-y-2">
                    <li>
                      <a
                        href="#"
                        className="hover:text-pink-600 cursor-pointer block"
                      >
                        Dresses
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="hover:text-pink-600 cursor-pointer block"
                      >
                        Shoes
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="hover:text-pink-600 cursor-pointer block"
                      >
                        Bags
                      </a>
                    </li>
                  </ul>
                </div>
              )}
            </div>

            <div>
              <ul className=" font-[16px]  space-y-2" >
                <li>
                  <a href="#">Electronics</a>
                </li>
                <li>
                  <a href="#">Home&lifestyle</a>
                </li>
                <li>
                  <a href="#">Medicine</a>
                </li>
                <li>
                  <a href="#">Sports & Outdoor</a>
                </li>
                <li>
                  <a href="#">Baby's & Toys</a>
                </li>

                <li>
                  <a href="#">Groceries & Pets</a>
                </li>

                <li>
                  <a href="#">Health & Beauty</a>
                </li>
              </ul>
            </div>
           
              

          </div>
          <div className="col-span-3">
   <img
        src={images[currentIndex]}
        alt="slider"
        onClick={handleClick}
        className=""
      />  
      

          </div>
        </div>
      </section>
    </>
  );
}
export default Homeherosection1;
