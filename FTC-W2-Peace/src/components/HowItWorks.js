import React from 'react';

const stepsData = [
  {
    image: '/img/Frame1.png',
    title: 'Register your Spend.In account.',
  },
  {
    image: '/img/Frame2.png',
    title: 'Fill in the list of your business expenses.',
  },
  {
    image: '/img/Frame3.png',
    title: 'Done, let\'s continue the work.',
  },
];

const HowItWorks = () => {
  return (
    <section className="bg-slate-900 text-white py-20 px-4">
      <div className="container mx-auto text-center">

        <div className="mb-16">
          <p className="text-purple-400 font-bold mb-2">HOW IT WORKS</p>
          <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
            Few Easy Steps and Done
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            In just few easy step, you are all set to manage your business finances. Manage all expenses with Spend.In all in one place.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {stepsData.map((step, index) => (
            <div key={index} className="text-center">
              <div className="relative inline-block mb-6">
                <img src={step.image} alt="" className="w-full h-48 object-contain" />
                <div className="absolute -top-6 -left-6 bg-purple-600 h-12 w-12 rounded-full flex items-center justify-center text-2xl font-bold">
                  {index + 1}
                </div>
              </div>
              <p className="text-white font-semibold text-lg">{step.title}</p>
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-4">
          <button className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-8 rounded-lg transition-colors">
            Get a Free Demo
          </button>
          <button className="bg-gray-800 hover:bg-gray-700 text-white font-bold py-3 px-8 rounded-lg transition-colors">
            See Pricing
          </button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
