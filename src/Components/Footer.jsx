// import React from "react";
// import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";

// const Footer = () => {
//   return (
//     <footer className="bg-gray-700 text-gray-300 py-10 px-6 mt-16">
//       <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

//         {/* Company Info */}
//         <div>
//           <h2 className="text-2xl font-bold text-white">TechNova Solutions</h2>
//           <p className="mt-3 text-gray-400 text-sm md:text-base">
//             Empowering businesses with cutting-edge web, software, and cloud
//             solutions. We help you grow your digital future.
//           </p>
//         </div>

//         {/* Quick Links */}
//         <div>
//           <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
//           <ul className="space-y-2 text-sm md:text-base">
//             <li><a href="/about" className="hover:text-blue-500">About Us</a></li>
//             <li><a href="/services" className="hover:text-blue-500">Services</a></li>
//             <li><a href="/careers" className="hover:text-blue-500">Careers</a></li>
//             <li><a href="/contact" className="hover:text-blue-500">Contact</a></li>
//           </ul>
//         </div>

//         {/* Services */}
//         <div>
//           <h3 className="text-lg font-semibold text-white mb-3">Our Services</h3>
//           <ul className="space-y-2 text-sm md:text-base">
//             <li><a href="/software" className="hover:text-blue-500">Software Development</a></li>
//             <li><a href="/web" className="hover:text-blue-500">Web Development</a></li>
//             <li><a href="/cloud" className="hover:text-blue-500">Cloud Solutions</a></li>
//             <li><a href="/consulting" className="hover:text-blue-500">IT Consulting</a></li>
//           </ul>
//         </div>

//         {/* Contact & Socials */}
//         <div>
//           <h3 className="text-lg font-semibold text-white mb-3">Contact Us</h3>
//           <p className="text-sm md:text-base">Email: info@technova.com</p>
//           <p className="text-sm md:text-base">Phone: +91 98765 43210</p>

//           <div className="flex gap-4 mt-4">
//             <a href="#" className="hover:text-blue-500"><FaFacebookF /></a>
//             <a href="#" className="hover:text-blue-400"><FaTwitter /></a>
//             <a href="#" className="hover:text-blue-700"><FaLinkedinIn /></a>
//             <a href="#" className="hover:text-pink-500"><FaInstagram /></a>
//           </div>
//         </div>
//       </div>

//       {/* Bottom Bar */}
//       <div className="border-t border-gray-700  pt-5 text-center text-gray-500 text-xs md:text-sm">
//         © {new Date().getFullYear()} TechNova Solutions. All rights reserved.
//       </div>
//     </footer>
//   );
// };

// export default Footer;



import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-gray-300 py-8 px-4">
      <div className="container mx-auto text-center">
        
        <p className="text-xs text-gray-500 mt-6">
          © {new Date().getFullYear()} TechNova Solutions. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
