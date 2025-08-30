import React from 'react';

const benefitsData = [
  {
    image: '/img/Invoice.png',
    title: 'Automatic Invoice Payment',
    description: 'No need to pay manually, we provide automatic invoice payment service! Set a payment schedule and you\'re done, it\'s that easy!',
  },
  {
    image: '/img/frame2.svg',
    title: 'Clear payment history',
    description: 'Still writing manual expenses? Our platform breaks down every expense you log down to the millisecond!',
  },
  {
    image: '/img/visa-card.svg',
    title: 'Use of multi-card payments',
    description: 'Have more than 1 bank account or credit/debit card? Our platform is already integrated with many banks around the world, for easier payments!',
  },
];

const Benefits = () => {
  return (
    <section className="bg-white py-20 px-4">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center md:text-left md:flex md:items-center md:justify-between mb-16">
          <div className="md:w-1/2">
            <p className="text-purple-600 font-bold mb-2">WHY USE SPEND.IN</p>
            <h2 className="text-4xl md:text-5xl font-bold text-black leading-tight">
              Easy, Simple, <br /> Affordable
            </h2>
          </div>
          <div className="md:w-1/2 mt-4 md:mt-0">
            <p className="text-gray-600 text-lg">
              Our platform helps your business in managing expenses. These are some of the reasons why you should use our platform in managing business finances.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {benefitsData.map((benefit, index) => (
            <div key={index} className="bg-gray-50 rounded-lg overflow-hidden text-center md:text-left">
              <img src={benefit.image} alt={benefit.title} className="w-full h-64 object-cover object-center" />
              <div className="p-6">
                <h3 className="text-2xl font-bold text-black mb-4">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
