import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white text-gray-500">
      <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-x-8 gap-y-12">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center mb-4">
                <img src="/icon/Logo.png" alt="Spend.In" className="h-8 mr-2" />
                <span className="font-bold text-2xl text-black">Spend.In</span>
            </div>
            <p className="text-sm">
              Data visualization, and expense management for your business.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-black mb-4">Product</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="/#" className="hover:text-purple-600">Digital Invoice</a></li>
              <li><a href="/#" className="hover:text-purple-600">Insights</a></li>
              <li><a href="/#" className="hover:text-purple-600">Reimbursements</a></li>
              <li><a href="/#" className="hover:text-purple-600">Virtual Assistant</a></li>
              <li><a href="/#" className="hover:text-purple-600">Artificial Intelligence</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-black mb-4">Company</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="/#" className="hover:text-purple-600">About Us</a></li>
              <li><a href="/#" className="hover:text-purple-600">Newsletters</a></li>
              <li><a href="/#" className="hover:text-purple-600">Our Partners</a></li>
              <li><a href="/#" className="hover:text-purple-600">Career</a></li>
              <li><a href="/#" className="hover:text-purple-600">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-black mb-4">Resources</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="/#" className="hover:text-purple-600">Blog</a></li>
              <li><a href="/#" className="hover:text-purple-600">Pricing</a></li>
              <li><a href="/#" className="hover:text-purple-600">FAQ</a></li>
              <li><a href="/#" className="hover:text-purple-600">Events</a></li>
              <li><a href="/#" className="hover:text-purple-600">Ebook & Guide</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-black mb-4">Follow Us</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="/#" className="hover:text-purple-600">LinkedIn</a></li>
              <li><a href="/#" className="hover:text-purple-600">Twitter</a></li>
              <li><a href="/#" className="hover:text-purple-600">Instagram</a></li>
              <li><a href="/#" className="hover:text-purple-600">Facebook</a></li>
              <li><a href="/#" className="hover:text-purple-600">YouTube</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-gray-200 flex flex-col sm:flex-row justify-between items-center">
          <div className="flex flex-col sm:flex-row sm:flex-wrap justify-center items-center gap-x-6 gap-y-2 text-black font-medium text-center sm:text-left">
            <a href="/#" className="hover:text-purple-600">Privacy Policy</a>
            <span className="text-gray-300">|</span>
            <a href="/#" className="hover:text-purple-600">Terms & Conditions</a>
            <span className="text-gray-300">|</span>
            <a href="/#" className="hover:text-purple-600">Cookie Policy</a>
          </div>
          <p className="mt-4 sm:mt-0 text-gray-500 text-sm">© Picko Lab 2022</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
