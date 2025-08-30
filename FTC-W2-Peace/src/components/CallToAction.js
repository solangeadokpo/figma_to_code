import React from 'react';

const CallToAction = () => {
  return (
    <section className="bg-[#0D121F] text-white pt-20 pb-40 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid md:grid-cols-2 gap-8 items-center">

          <div className="text-left z-10">
            <span className="text-purple-400 font-semibold">DOWNLOAD NOW!</span>
            <h2 className="text-4xl md:text-5xl font-bold my-4 leading-tight">
              Start Track Your Business <br /> Expenses Today
            </h2>
            <p className="text-gray-400 max-w-md mb-8">
              Are you ready to make your business more organized? Download Spend.in now!
            </p>
            <button className="bg-purple-600 text-white font-bold py-3 px-6 rounded-full hover:bg-purple-700 transition-colors">
              Get a Free Demo
            </button>
          </div>
        </div>

        <div className="hidden md:block absolute top-0 right-0 h-full w-1/2 pointer-events-none">
          <img 
            src="/img/Content1.png" 
            alt="Dashboard preview" 
            className="absolute top-0 w-auto rounded-lg shadow-2xl transform translate-y-12 translate-x-1/4 lg:translate-x-1/3"
          />
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
