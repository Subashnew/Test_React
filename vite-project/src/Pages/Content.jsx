import React from 'react'

const Content = () => {
  return (
    <>
     <section
        className="grid grid-cols-1 p:10 w:full gap-20 justify-center content-center
      
      sm:grid-cols-[250px_1fr] sm:p-15"
      >
        <aside
          className="flex flex-col justify-start items-start flex-wrap w-full"
        >
          <div
            className="flex flex-col justify-center items-center p-4 gap-5 "
          >
            <h1 className="uppercase font-bold text-2xl">Highlights</h1>
            <ul className="list-disc grid gap-1 [&_li]:font-normal [&_li]:text-gray-700">
              <a href="">
                <li>Deals of the days </li>
              </a>
              <a href="">
                <li>Free Shipping </li>
              </a>
              <a href="">
                <li>Best Sellers </li>
              </a>
              <a href="">
                <li>Feature Products </li>
              </a>
            </ul>
          </div>

          <div
            className="flex flex-col justify-center items-center p-4 gap-5 
           sm:w:100px"
          >
            <h1 className="uppercase font-bold text-2xl">Category</h1>
            <ul className="list-disc grid gap-1 [&_li]:font-normal text-gray-700">
              <a href="">
                <li>Vegetables </li>
              </a>
              <a href="">
                <li>Fruits </li>
              </a>
              <a href="">
                <li>Meats </li>
              </a>
              <a href="">
                <li>Dried Foods </li>
              </a>
              <a href="">
                <li>Organic Juices </li>
              </a>
            </ul>
          </div>
        </aside>
        <section className="grid grid-cols-2 lg:grid-cols-3 grid-rows-2 p-3 sm:p-5 gap-4 sm:gap-6 lg:gap-10 w-full max-w-7xl">
          <div className=" grid grid-rows-[1fr_0.5fr] grid-cols-1  border  rounded-xl border-gray-300 w-full overflow-hidden">
            <a href="">
              <img
                src="https://wptheme.co.in/organic-html/images/product/01.png"
                alt=""
                className=" w-full h-full object-contain object-center aspect-square"
              />
            </a>
            
            <div className="border-t border-gray-300 flex flex-col justify-center items-center gap-2">
              <span className="font-medium text-xl ">Tomato</span>
              <div className="flex gap-1 flex-wrap justify-center items-center">
                <span className="font-bold text-xl text-gray-400 line-through">
                  $99.00
                </span>
                <span className="font-bold text-xl text-orange-300">
                  $90.00
                </span>
              </div>
            </div>
          </div>
          <div className=" grid grid-rows-[1fr_0.5fr] grid-cols-1 border rounded-xl border-gray-300">
            <a href="">
              <img
                className="w-full h-full object-contain object-center"
                src="https://wptheme.co.in/organic-html/images/product/02.png"
                alt=""
              />
            </a>
            <div className="border-t border-gray-300 flex flex-col justify-center items-center gap-2">
              <span className="font-medium text-xl ">Broccoli</span>
              <div className="flex gap-4">
                <span className="font-bold text-xl text-orange-300">
                  $90.00
                </span>
              </div>
            </div>
          </div>
          <div className=" grid grid-rows-[1fr_0.5fr] grid-cols-1  border rounded-xl border-gray-300">
            <a href="">
              <img
                className="w-full h-full object-contain object-center"
                src="https://wptheme.co.in/organic-html/images/product/03.png"
                alt=""
              />
            </a>
            <div className="border-t border-gray-300 flex flex-col justify-center items-center gap-2">
              <span className="font-medium text-xl ">Onion</span>
              <div className="flex gap-4">
                <span className="font-bold text-xl text-orange-300">
                  $90.00
                </span>
              </div>
            </div>
          </div>
          <div className=" grid grid-rows-[1fr_0.5fr] grid-cols-1  border rounded-xl border-gray-300">
            <a href="">
              <img
                className="w-full h-full object-contain object-center"
                src="https://wptheme.co.in/organic-html/images/product/04.png"
                alt=""
              />
            </a>
            <div className="border-t border-gray-300 flex flex-col justify-center items-center gap-2">
              <span className="font-medium text-xl ">Potato</span>
              <div className="flex gap-4">
                <span className="font-bold text-xl text-orange-300">
                  $90.00
                </span>
              </div>
            </div>
          </div>
          <div className=" grid grid-rows-[1fr_0.5fr] grid-cols-1  border rounded-xl border-gray-300">
            <a href="">
              <img
                className="w-full h-full object-contain object-center"
                src="https://wptheme.co.in/organic-html/images/product/05.png"
                alt=""
              />
            </a>
            <div className="border-t border-gray-300 flex flex-col justify-center items-center gap-2">
              <span className="font-medium text-xl text-center ">
                Sugar Beets
              </span>
              <div className="flex gap-4">
                <span className="font-bold text-xl text-orange-300">
                  $90.00
                </span>
              </div>
            </div>
          </div>
          <div className=" grid grid-rows-[1fr_0.5fr] grid-cols-1  border rounded-xl border-gray-300">
            <a href="">
              <img
                className="w-full h-full object-contain object-center"
                src="https://wptheme.co.in/organic-html/images/product/06.png"
                alt=""
              />
            </a>
            <div className="border-t border-gray-300 flex flex-col justify-center items-center gap-2">
              <span className="font-medium text-xl ">Garlic</span>
              <div className="flex gap-4">
                <span className="font-bold text-xl text-orange-300">
                  $90.00
                </span>
              </div>
            </div>
          </div>
          <div className=" grid grid-rows-[1fr_0.5fr] grid-cols-1  border rounded-xl border-gray-300">
            <a href="">
              <img
                className="w-full h-full object-contain object-center"
                src="https://wptheme.co.in/organic-html/images/product/07.png"
                alt=""
              />
            </a>
            <div className="border-t border-gray-300 flex flex-col justify-center items-center gap-2 min-w-0">
              <span className="font-medium text-xl text-center">
                Cauli Flower
              </span>
              <div className="flex gap-4">
                <span className="font-bold text-xl text-orange-300">
                  $90.00
                </span>
              </div>
            </div>
          </div>
          <div className=" grid grid-rows-[1fr_0.5fr] grid-cols-1  border rounded-xl border-gray-300">
            <a href="">
              <img
                className="w-full h-full object-contain object-center"
                src="https://wptheme.co.in/organic-html/images/product/08.png"
                alt=""
              />
            </a>
            <div className="border-t border-gray-300 flex flex-col justify-center items-center gap-2">
              <span className="font-medium text-xl ">Brinjal</span>
              <div className="flex gap-4">
                <span className="font-bold text-xl text-orange-300">
                  $90.00
                </span>
              </div>
            </div>
          </div>
          <div className=" grid grid-rows-[1fr_0.5fr] grid-cols-1  border rounded-xl border-gray-300">
            <a href="">
              <img
                className="w-full h-full object-contain object-center"
                src="https://wptheme.co.in/organic-html/images/product/09.png"
                alt=""
              />
            </a>
            <div className="border-t border-gray-300 flex flex-col justify-center items-center gap-2">
              <span className="font-medium text-xl ">Banana</span>
              <div className="flex gap-4">
                <span className="font-bold text-xl text-orange-300">
                  $90.00
                </span>
              </div>
            </div>
          </div>
        </section>
      </section>
    </>
  )
}

export default Content
