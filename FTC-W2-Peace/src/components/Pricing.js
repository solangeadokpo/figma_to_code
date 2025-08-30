import React, { useState } from 'react';

const CheckIcon = () => (
  <div className="flex-shrink-0 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
    </svg>
  </div>
);

const HeartIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-purple-600" fill="currentColor" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
  </svg>
);

const ProIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-purple-600" fill="currentColor" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M12 14l9-5-9-5-9 5 9 5z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0112 21.054a11.952 11.952 0 01-6.824-4.001 12.083 12.083 0 01.665-6.479L12 14z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M12 14l9-5-9-5-9 5 9 5z" transform="translate(0, 6)" />
  </svg>
);

const UltimateIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-purple-600" fill="currentColor" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M13 10V3L4 14h7v7l9-11h-7z" />
  </svg>
);

const CrossIcon = () => (
  <div className="flex-shrink-0 w-5 h-5 bg-gray-300 rounded-full flex items-center justify-center">
    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12"></path>
    </svg>
  </div>
);

const plans = {
  monthly: [
    {
      name: 'Free',
      icon: <HeartIcon />,
      price: '$0',
      description: 'Perfect plan to get started',
      subDescription: 'A free plan grants you access to some cool features of Spend.In.',
      features: [
        { text: 'Sync accross device', included: true },
        { text: '5 workspace', included: true },
        { text: 'Collaborate with 5 user', included: true },
        { text: 'Sharing permission', included: false },
        { text: 'Admin tools', included: false },
        { text: '100+ integrations', included: false },
      ],
      buttonText: 'Get Your Free Plan',
    },
    {
      name: 'Pro',
      icon: <ProIcon />,
      price: '$12',
      description: 'Perfect plan for professionals!',
      subDescription: 'For professional only! Start arranging your expenses with our best templates.',
      popular: true,
      features: [
        { text: 'Everything in Free Plan', included: true },
        { text: 'Unlimited workspace', included: true },
        { text: 'Collaborative workspace', included: true },
        { text: 'Sharing permission', included: true },
        { text: 'Admin tools', included: true },
        { text: '100+ integrations', included: true },
      ],
      buttonText: 'Get Started',
    },
    {
      name: 'Ultimate',
      icon: <UltimateIcon />,
      price: '$33',
      description: 'Best suits for great company!',
      subDescription: 'If you a finance manager at big company, this plan is a perfect match.',
      features: [
        { text: 'Everything in Pro Plan', included: true },
        { text: 'Daily performance reports', included: true },
        { text: 'Dedicated assistant', included: true },
        { text: 'Artificial intelligence', included: true },
        { text: 'Marketing tools & automations', included: true },
        { text: 'Advanced security', included: true },
      ],
      buttonText: 'Get Started',
    },
  ],
  yearly: [
    {
      name: 'Free',
      icon: <HeartIcon />,
      price: '$0',
      description: 'Perfect plan to get started',
      subDescription: 'A free plan grants you access to some cool features of Spend.In.',
      features: [
        { text: 'Sync accross device', included: true },
        { text: '5 workspace', included: true },
        { text: 'Collaborate with 5 user', included: true },
        { text: 'Sharing permission', included: false },
        { text: 'Admin tools', included: false },
        { text: '100+ integrations', included: false },
      ],
      buttonText: 'Get Your Free Plan',
    },
    {
      name: 'Pro',
      icon: <ProIcon />,
      price: '$120',
      description: 'Perfect plan for professionals!',
      subDescription: 'For professional only! Start arranging your expenses with our best templates.',
      popular: true,
      features: [
        { text: 'Everything in Free Plan', included: true },
        { text: 'Unlimited workspace', included: true },
        { text: 'Collaborative workspace', included: true },
        { text: 'Sharing permission', included: true },
        { text: 'Admin tools', included: true },
        { text: '100+ integrations', included: true },
      ],
      buttonText: 'Get Started',
    },
    {
      name: 'Ultimate',
      icon: <UltimateIcon />,
      price: '$330',
      description: 'Best suits for great company!',
      subDescription: 'If you a finance manager at big company, this plan is a perfect match.',
      features: [
        { text: 'Everything in Pro Plan', included: true },
        { text: 'Daily performance reports', included: true },
        { text: 'Dedicated assistant', included: true },
        { text: 'Artificial intelligence', included: true },
        { text: 'Marketing tools & automations', included: true },
        { text: 'Advanced security', included: true },
      ],
      buttonText: 'Get Started',
    },
  ],
};

const Pricing = () => {
  const [billingCycle, setBillingCycle] = useState('monthly');

  return (
    <section className="bg-white py-20 px-4">
      <div className="container mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-black">Ready to Get Started?</h2>
        <p className="text-gray-500 mb-12">Choose a plan that suits your business needs</p>

        <div className="flex justify-center items-center mb-12 space-x-4">
          <span className={`font-bold ${billingCycle === 'monthly' ? 'text-black' : 'text-gray-400'}`}>Monthly</span>
          <div className="relative cursor-pointer" onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}>
            <div className="w-14 h-7 bg-purple-600 rounded-full"></div>
            <div className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full transition-transform ${billingCycle === 'yearly' ? 'transform translate-x-7' : ''}`}></div>
          </div>
          <span className={`font-bold ${billingCycle === 'yearly' ? 'text-black' : 'text-gray-400'}`}>Yearly</span>
          <span className="bg-purple-100 text-purple-600 text-xs font-bold px-2 py-1 rounded-full">Save 65%</span>
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans[billingCycle].map((plan, index) => (
            <div key={index} className={`p-8 rounded-lg shadow-lg relative ${plan.popular ? 'bg-white border-2 border-purple-600' : 'bg-[#F7F1FF]'}`}>
              {plan.popular && (
                <span className="absolute top-0 -mt-3 bg-black text-white text-xs font-bold px-3 py-1 rounded-full">Popular</span>
              )}
              <h3 className="text-2xl font-bold mb-2 text-black flex items-center justify-center">
                {plan.icon}
                <span className="ml-2">{plan.name}</span>
              </h3>
              <p className="text-gray-500 mb-4">{plan.description}</p>
              <p className="text-5xl font-bold text-black">{plan.price}<span className="text-lg font-normal text-gray-500">/{billingCycle === 'monthly' ? 'month' : 'year'}</span></p>
              <p className="text-gray-500 my-6 h-12">{plan.subDescription}</p>
              
              <ul className="text-left mb-8 space-y-4">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center">
                    {feature.included ? <CheckIcon /> : <CrossIcon />}
                    <span className="ml-3 text-black">{feature.text}</span>
                  </li>
                ))}
              </ul>

              <button className="w-full bg-purple-600 text-white py-3 rounded-lg font-bold hover:bg-purple-700 transition-colors">
                {plan.buttonText}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
