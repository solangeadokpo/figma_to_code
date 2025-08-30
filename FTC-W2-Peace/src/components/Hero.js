import React from 'react';

const Hero = () => {
  return (
    <div className="relative text-center py-20 px-4">

      <div className="absolute top-0 left-0 w-full h-full z-0 overflow-hidden">
        <img src="/icon/Ellipse1.svg" alt="" className="absolute -top-1/4 -right-1/4" />
        <img src="/icon/Ellipse2.svg" alt="" className="absolute -bottom-1/4 -left-1/4" />
      </div>

      <div className="relative z-10">
        <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-4">
          All your business <br /> expenses in one place.
        </h1>
        <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-8">
          Your one-stop finance empower platform. Manage all your business expenses with our supafast app.
        </p>
        <div className="flex justify-center space-x-4 mb-16">
          <button className="bg-purple-600 text-white px-6 py-3 rounded-md hover:bg-purple-700 font-semibold">Get a Free Demo</button>
          <button className="bg-gray-800 text-white px-6 py-3 rounded-md hover:bg-gray-700 font-semibold">See Pricing</button>
        </div>

        <div className="max-w-6xl mx-auto">
            <img src="/img/Dashboard.jpg" alt="Dashboard preview" className="rounded-lg shadow-2xl" />
        </div>
      </div>
    </div>
  );
};

export default Hero;
