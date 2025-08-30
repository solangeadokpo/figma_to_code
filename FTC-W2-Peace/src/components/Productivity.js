import React, { useState } from 'react';

const CheckIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mr-3 flex-shrink-0">
    <circle cx="12" cy="12" r="12" fill="#22C55E"/>
    <path d="M8 12.3636L10.9091 15L16 9" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const CrossIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mr-3 flex-shrink-0">
    <circle cx="12" cy="12" r="12" fill="#EF4444"/>
    <path d="M15 9L9 15" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M9 9L15 15" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const Productivity = () => {
  const [activeView, setActiveView] = useState('with'); 

  const withPoints = [
    'Analyze your business cost easily with group transaction thorough tagging feature.',
    'Add more than one card for payment. Integrated with more than 50+ payment method and support bulk payment.',
    'Arrange your business expenses by date, name, etc., with just one click.',
  ];

  const withoutPoints = [
    'Complex recording process due to every administrative file in a different place.',
    'Need more effort to pay manually one by one invoice because there is no payment accommodation.',
    'Manual data arranging needs a long time because the different months/years are not in the same place.',
  ];

  const currentData = {
    with: {
      title: 'Track Business Expenses until its Millisecond',
      points: withPoints,
      icon: <CheckIcon />,
      image: '/img/Success Stories.png'
    },
    without: {
      title: 'Taking too long to tidy up administrative files makes it unproductive',
      points: withoutPoints,
      icon: <CrossIcon />,
      image: '/img/Success Stories2.png'
    }
  };

  const { title, points, icon, image } = currentData[activeView];

  return (
    <section className="py-20 px-4 bg-white">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-left mb-12">
          <p className="text-purple-600 font-bold mb-2 uppercase tracking-wider">INCREASE PRODUCTIVITY</p>
          <h2 className="text-4xl md:text-5xl font-bold leading-tight text-gray-900">
            Reduce Time in Doing Manual Work <br /> Managing Expenses
          </h2>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-16 mb-24">
          <div className="w-full md:w-3/5">
            <div className="flex mb-8 bg-gray-100 rounded-full p-1 max-w-sm">
              <button 
                onClick={() => setActiveView('with')}
                className={`w-1/2 py-2 rounded-full ${activeView === 'with' ? 'bg-blue-700 text-white' : 'text-gray-500'}`}>
                With Spend.in
              </button>
              <button 
                onClick={() => setActiveView('without')}
                className={`w-1/2 py-2 rounded-full ${activeView === 'without' ? 'bg-blue-700 text-white' : 'text-gray-500'}`}>
                Without Spend.in
              </button>
            </div>
            <h3 className="text-3xl font-bold text-gray-900 mb-6">{title}</h3>
            <ul className="space-y-4">
              {points.map((point, index) => (
                <li key={index} className="flex items-start">
                  {icon}
                  <span className="text-lg text-black">{point}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="w-full md:w-2/5 flex justify-center">
            <div>
              <img src={image} alt={title} className="w-full rounded-lg shadow-lg" />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Productivity;
