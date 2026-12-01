import { useState } from "react";
import "./App.css";
import "./index.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <section
        className="grid grid-cols-1 p:10 w:full gap-20
      
      sm:grid-cols-[150px_1fr] sm:p-15"
      >
        <div
          className="grid grid-cols-1 justify-items-start p-5 

 hidden sm:block"
        >
          <div
            className="flex flex-col justify-center items-center p-4 gap-5
           sm:w:100px "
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
        </div>
        <section className="grid grid-cols-2 min-[570px]:grid-cols-2 sm:grid-cols-3 grid-rows-2 p-3 sm:p-5 gap-4 sm:gap-6 lg:gap-10 w-full">
          <div className=" grid grid-rows-[1fr_0.5fr] grid-cols-1  border  rounded-xl border-gray-300 min-w-0 w-full overflow-hidden">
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
      {/* Footer */}
      <section className="bg-gray-950 ">
      <section className="bg-gray-950">
        <div
          className="grid grid-cols-[100px_1fr] gap-20 px-20 place-content-center p-10
        "
        >
          <div>
            <img
              className=""
              src="https://wptheme.co.in/organic-html/images/header1/footer_logo.png"
              alt=""
            />
          </div>

          <div className="flex  gap-5 justify-center items-center">
            <span className="uppercase font-bold text-orange-400 text-2xl">
              newsletter
            </span>
            <input
              type="email"
              placeholder="Enter your email"
              className="border rounded-full p-3 flex-1 bg-black text-gray-300"
            />

            <button className="bg-gray-500 text-white px-5 py-2 rounded-full">
              Subscribe Now
            </button>
          </div>
        </div>
      </section>
      <section className=" grid sm:grid-cols-4  grid-cols-1 gap-10 p-20 w-full">
        <div className=" flex flex-wrap">
          <p className=" text-white">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam congue <br />
            quis quam eget efficitur. Vestibulum venenatis tortor ipsum, at <br />
            venenatis tellus aliquet eu. Orci varius natoque penatibus...
          </p>
        </div>
        <div className="flex flex-col justify-center items-center gap-5">
          <span className="text-2xl text-orange-400 font-bold ">Categories</span>
          <ul className="flex flex-col gap-4 text-white [&_a]:hover:text-orange-400">
            <a href=""><li>Vegetables</li></a>
            <a href=""><li>Fruits</li></a>
            <a href=""><li>Meats</li></a>
            <a href=""><li>Organic Foods</li></a>
            <a href=""><li>Others</li></a>
          </ul>
        </div>
        <div className="flex flex-col justify-center items-center gap-5">
          <span className="text-2xl text-orange-400 font-bold ">My Account</span>
          <ul className="flex flex-col gap-4 text-white [&_a]:hover:text-orange-400">
            <a href=""><li>My Account</li></a>
            <a href=""><li>Discount</li></a>
            <a href=""><li>Person Information</li></a>
            <a href=""><li>Order History</li></a>
            <a href=""><li>Wishlist</li></a>
          </ul>
        </div>
        <div className="flex flex-col justify-center items-center gap-5">
          <span className="text-2xl text-orange-400 font-bold ">Stay Connected</span>
          <ul className="flex flex-col gap-4 text-white [&_a]:hover:text-orange-400">
            <a href=""><li>Facebook</li></a>
            <a href=""><li>Twitter</li></a>
            <a href=""><li>Google</li></a>
            <a href=""><li>Youtube</li></a>
            <a href=""><li>Linked In</li></a>
          </ul>
        </div>
      </section>
      </section>
    </>
  );
}

export default App;
