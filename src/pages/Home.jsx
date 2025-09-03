import React from "react";
import User from "./User";

const Home = () => {

  

  return (
    <div>
      
      <section className="bg-gray-900 py-16 px-6">
      <div className="container mx-auto flex flex-col-reverse md:flex-row items-center gap-10">
        
       
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight">
            TechNova <span className="text-blue-600">Solutions</span>
          </h1>
          <p className="mt-4 text-gray-600 text-base md:text-lg max-w-xl mx-auto md:mx-0">
            Empowering businesses with cutting-edge software, web, and cloud
            solutions. We help you build scalable digital products to grow your
            future.
          </p>
        </div>

        
        <div className="flex-1 grid grid-cols-2 gap-4">
          <img
            src="https://i.pinimg.com/1200x/53/9c/5a/539c5ac94d71e9ebbfb9dede69a18366.jpg"
            alt="IT Team"
            className="w-full h-48 sm:h-56 md:h-64 object-cover rounded-xl shadow-md"
          />
          <img
            src="https://i.pinimg.com/736x/b3/33/48/b33348c363142029f846acbfd54f9158.jpg"
            alt="Office Setup"
            className="w-full h-48 sm:h-56 md:h-64 object-cover rounded-xl shadow-md mt-4 sm:mt-6"
          />
        </div>
      </div>
    </section>

     
    
     
      <section className="bg-gray-100">
        <User />
      </section>
    </div>
  );
};

export default Home;
