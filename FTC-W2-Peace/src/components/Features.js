import React from 'react';

const featuresData = [
  {
    icon: '/icon/icon1.png',
    title: 'Automatic Invoice Payment',
    description: 'Automatic payments help you to arrange payments on a certain date without doing it manually again.',
  },
  {
    icon: '/icon/icon2.png',
    title: 'Clear payment history',
    description: 'Clear payment history helps you to track your business expenses on specific dates.',
  },
  {
    icon: '/icon/icon3.png',
    title: 'Use of multi-card payments',
    description: 'Have more than one debit or credit card? Don\'t worry, we support payments using more than one card.',
  },
];

const Features = () => {
  return (
    <section className="bg-white py-20 px-4">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-purple-600 font-bold mb-2">WHY USE SPEND.IN</p>
          <h2 className="text-4xl md:text-5xl font-bold text-black leading-tight mb-4">
            Easy, Simple, Affordable
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            Our platform helps your business in managing expenses. These are some of the reasons why you should use our platform in managing business finances.
          </p>
        </div>

        {/* Features Content */}
        <div className="flex flex-col md:flex-row items-center gap-16">
          <div className="md:w-1/2 space-y-12">
            {featuresData.map((feature, index) => (
              <div key={index} className="flex items-start">
                <img src={feature.icon} alt="" className="h-12 w-12 mr-6" />
                <div>
                  <h3 className="text-2xl font-bold text-black mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="md:w-1/2">
            <div className="bg-gray-50 rounded-lg p-8">
                <img src="/img/Content.png" alt="Transaction History" className="w-full rounded-md shadow-lg" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
