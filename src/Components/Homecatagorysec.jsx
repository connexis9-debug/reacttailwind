import React from 'react'

function Homecatagorysec() {
  return (
    <>

    <section>
        
<div className="px-24 py-12    ">
          <div className=" flex  gap-4  ">
            <div className="bg-[#DB4444] w-5 h-10  rounded-md "></div>

            <h1 className="text-[#DB4444] text-[16px] font-semibold pt-2 ">
              catagories        
            </h1>
          </div>

          <div className="flex gap-16">
            <h1 className="text-[36px] font-semibold pt-4">Browse By Category</h1>
           


            <div className="gap-2 flex  pl-[724px] ">
              <button className="  rounded-full p-2 h-[46px] w-[46px]  ">
                <img src="/public/images/icons_arrow-left.png" alt="" />
              </button>
              <button className=" p-2 rounded-full h-[46px] w-[46px]  ">
                <img src="/public/images/icons arrow-right.png" alt="" />
              </button>
            </div>
          </div>






{/* cardssection */}


 <div className="py-10   flex gap-8">
              
              {/* carsection1 */}
            <div className="bg-[white] border-2 rounded-md hover:bg-[#DB4444] border-gray-300 w-[170px] h-[145px]   space-y-3 flex justify-center items-center flex-col ">
              

              
               <button className='flex justify-center items-center'> <img
                  className=" "
                  src="/public/images/Category-CellPhone.png"
                  alt=""
                /></button>
                <h1>Phones</h1>
              

 
 

            </div>

      {/* carsection2 */}
            <div className="bg-[white] border-2 rounded-md hover:bg-[#DB4444] border-gray-300 w-[170px] h-[145px]   space-y-3 flex justify-center items-center flex-col ">
              

              
               <button className='flex justify-center items-center'> <img
                  className=" "
                  src="/public/images/Category-Computer.png"
                  alt=""
                /></button>
                <h1>Phones</h1>
              

 
 

            </div>


          {/* carsection3 */}
            <div className="bg-[white] border-2 rounded-md hover:bg-[#DB4444] border-gray-300 w-[170px] h-[145px]   space-y-3 flex justify-center items-center flex-col ">
              

              
               <button className='flex justify-center items-center'> <img
                  className=" "
                  src="/public/images/Category-SmartWatch.png"
                  alt=""
                /></button>
                <h1>Phones</h1>
              

 
 

            </div>




                  {/* carsection4 */}
            <div className="bg-[#DB4444] border-2 rounded-md hover:bg-[#DB4444]  border-gray-300 w-[170px] h-[145px]   space-y-3 flex justify-center items-center flex-col ">
              

              
               <button className='flex justify-center items-center'> <img
                  className=" text-[black] "
                  src="/public/images/Category-Camera.png"
                  alt=""
                /></button>
                <h1>Phones</h1>
              

 
 

            </div>




                  {/* carsection5 */}
            <div className="bg-[white] border-2 rounded-md hover:bg-[#DB4444] border-gray-300 w-[170px] h-[145px]   space-y-3 flex justify-center items-center flex-col ">
              

              
               <button className='flex justify-center items-center'> <img
                  className=" "
                  src="/public/images/Category-Headphone.png"
                  alt=""
                /></button>
                <h1>Phones</h1>
              

 
 

            </div>



            {/* carsection6 */}
            <div className="bg-[white] border-2 rounded-md  border-gray-300 w-[170px] h-[145px] hover:bg-[#DB4444]  space-y-3 flex justify-center items-center flex-col ">
              

              
               <button className='flex justify-center items-center'> <img
                  className=" "
                  src="/public/images/Category-Gamepad.png"
                  alt=""
                /></button>
                <h1>Phones</h1>
              

 
 

            </div>






</div>



</div>
    </section>




    </>
  )
}

export default Homecatagorysec
