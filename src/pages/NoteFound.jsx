import React from "react";


const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen  text-center">
      <h1 className="text-6xl font-bold text-white">404</h1>
      <h3 className="text-2xl mt-4 text-gray-400">Page Not Found</h3>
      <p className="mt-2 text-gray-400">
        The page you are looking for doesn’t exist or has been moved.
      </p>
     
    </div>
  );
};

export default NotFound;
