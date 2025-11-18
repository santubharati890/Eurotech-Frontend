import React from "react";
import { FaFacebookF, FaTwitter, FaYoutube, FaInstagram, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-white text-black py-16">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Left Section */}
        <div>
          <img src="/euro.jpg" alt="Eurotech Logo" className="mb-4" />
          <p className="mb-6 max-w-xs">
            Your One-Stop Hub for all Organizational and Industrial Weighing/ Automation Solutions!
          </p>
          <div className="flex space-x-4 text-lg">
            <a href="#" aria-label="Facebook" className="hover:text-blue-500"><FaFacebookF /></a>
            <a href="#" aria-label="Twitter" className="hover:text-blue-400"><FaTwitter /></a>
            <a href="#" aria-label="YouTube" className="hover:text-red-600"><FaYoutube /></a>
            <a href="#" aria-label="Instagram" className="hover:text-pink-500"><FaInstagram /></a>
            <a href="#" aria-label="LinkedIn" className="hover:text-blue-700"><FaLinkedinIn /></a>
          </div>
        </div>

        {/* Useful Links */}
        <div>
          <h3 className="text-xl font-semibold mb-6">Useful Links</h3>
          <ul className="space-y-3">
            <li><a href="#faq" className="hover:underline">FAQs</a></li>
            <li><a href="#testimonials" className="hover:underline">Testimonials</a></li>
            <li><a href="#certifications" className="hover:underline">Certifications</a></li>
            <li><a href="#management" className="hover:underline">Management Team</a></li>
          </ul>
        </div>

        {/* Products */}
        <div>
          <h3 className="text-xl font-semibold mb-6">Products</h3>
          <ul className="space-y-3">
            <li><a href="#weighing-solutions" className="hover:underline">Weighing Systems</a></li>
            <li><a href="#load-cells" className="hover:underline">Load Cells</a></li>
            <li><a href="#indicators" className="hover:underline">Weighing Indicator</a></li>
            <li><a href="#equipments" className="hover:underline">Analytical Balance</a></li>
            <li><a href="#automation" className="hover:underline">Weighing Scales</a></li>
            <li><a href="#small-scale" className="hover:underline">Weigh Bridge</a></li>
          </ul>
        </div>

        {/* Tiger Logo Section */}
        <div className="flex flex-col items-center justify-center">
          <img
            src="/tiger-logo.jpg"
            alt="Tiger Logo"
            className="w-64 h-64 object-contain mb-4"
          />
         
        </div>
      </div>

      <div className="text-center mt-10 text-gray-400">
        © 2025 Eurotech Pvt. Ltd.
      </div>
    </footer>
  );
}
