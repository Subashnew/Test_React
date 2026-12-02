import React from "react";

const Footer = () => {
  return (
    <>
      <section className="bg-gray-950 mt-20">
        <section className="w-full grid grid-rows lg:grid-cols-[350px_1fr] lg:p-10 gap-5 place-content-center p-15">
          <div className="flex flex-col justify-start items-start gap-10 w-full">
            <img
              className="object-cover object-center"
              src="https://wptheme.co.in/organic-html/images/header1/footer_logo.png"
              alt=""
            />
            <div className=" flex flex-wrap">
              <p className=" text-white font-medium">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam
                congue 
                quis quam eget efficitur. Vestibulum venenatis tortor ipsum, at{" "}
            
                venenatis tellus aliquet eu. Orci varius natoque penatibus...
              </p>
            </div>
          </div>

         <section className="flex flex-col justify-start items-center gap-1">
          <div
            className="flex flex-col md:flex-row justify-around md:items-center items-start gap-5  w-full flex-wrap py-10
        ">
              <span className="uppercase font-bold text-orange-400 text-2xl">
                newsletter
              </span>
              <input
                type="email"
                placeholder="Enter your email"
                className="border rounded-full p-3 flex-1 w-full bg-black text-gray-300"
              />

              <button className="bg-gray-500 text-white px-5 py-3 rounded-full">
                Subscribe Now
              </button>
          

          </div>

          <div className=" flex sm:flex-rows flex-cols gap-10 w-full justify-start items-center flex-wrap py-5">
          <div className="flex flex-col justify-center items-start gap-5">
            <span className="text-2xl text-orange-400 font-bold ">
              Categories
            </span>
            <ul className="flex flex-col gap-4 text-white font-medium [&_a]:hover:text-orange-400">
              <a href="">
                <li>Vegetables</li>
              </a>
              <a href="">
                <li>Fruits</li>
              </a>
              <a href="">
                <li>Meats</li>
              </a>
              <a href="">
                <li>Organic Foods</li>
              </a>
              <a href="">
                <li>Others</li>
              </a>
            </ul>
          </div>


          <div className="flex flex-col justify-center items-start gap-5 flex-wra">
            <span className="text-2xl text-orange-400 font-bold ">
              My Account
            </span>
            <ul className="flex flex-col gap-4 font-medium text-white [&_a]:hover:text-orange-400">
              <a href="">
                <li>My Account</li>
              </a>
              <a href="">
                <li>Discount</li>
              </a>
              <a href="">
                <li>Person Information</li>
              </a>
              <a href="">
                <li>Order History</li>
              </a>
              <a href="">
                <li>Wishlist</li>
              </a>
            </ul>
          </div>
          <div className="flex flex-col justify-center items-start gap-5 flex-wrap">
            <span className="text-2xl text-orange-400 font-bold ">
              Stay Connected
            </span>
            <ul className="flex flex-col gap-4 text-white font-medium [&_a]:hover:text-orange-400">
              <a href="">
                <li>Facebook</li>
              </a>
              <a href="">
                <li>Twitter</li>
              </a>
              <a href="">
                <li>Google</li>
              </a>
              <a href="">
                <li>Youtube</li>
              </a>
              <a href="">
                <li>Linked In</li>
              </a>
            </ul>
          </div>
        </div>
        </section>
      </section>
        </section>
        
    </>
  );
};

export default Footer;
