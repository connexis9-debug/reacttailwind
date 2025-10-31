import { FaHeart, FaSearch, FaShoppingCart } from "react-icons/fa";

function Header() {
  return (
    <>
      <header>
        <div className="h-12 w-full  bg-zinc-950">
          <p className="text-white text-center pt-3  ">
            
            Summer Sale For All Swim Suits And Free Express Delivery-OFFF 50% 
            <a className="underline pl-3 font-[600] " href="#">
              Shop now
            </a>
          </p>
        </div>
</header>
    <nav className="  px-24 flex gap-52 py-8" >
        <div className="  ">
            <h1 className=" flex font-[700] text-[22px]  ">
                <a href="#"> Exclusive</a>
            </h1>
            </div>

        <div>
        <ul className="flex  gap-16 text[16px]  pt-1 font-[400]  ">
            <li>
                <a href="#">Home</a>
            </li>
            
            <li>
                <a href="#">Contact</a>
            </li>
            
            <li>
                <a href="#">About</a>
            </li>
            
            <li>
                <a href="#">Sign up</a>
            </li>
        </ul>
        </div>

       




<div className="flex items-center justify-end gap-4">
  {/* Search Box */}
  <div className="relative">
    <input
      type="text"
      placeholder="What are you looking for?"
      className="h-[38px] w-[347px] bg-gray-200 pl-4 pr-10 rounded-md focus:outline-none"
    />
    <FaSearch className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 cursor-pointer" />
  </div>

  {/* Heart & Cart Icons */}
  <FaHeart className="text-gray-700 text-xl cursor-pointer hover:text-pink-600 transition" />
  <FaShoppingCart className="text-gray-700 text-xl cursor-pointer hover:text-blue-600 transition" />
</div>








    </nav>

       
<hr className="border-t border-gray-300 mt-3" />
    
    </>
  );
}

export default Header;
