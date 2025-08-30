import React from 'react';

const testimonials = [
  {
    cardTitle: "It's just incredible!",
    quote: "It's just 1 month since I'm using Spend.In to manage my business expenses, but the result is very satisfying! My business finance now more neat than before, thanks to Spend.In!",
    name: 'Jimmy Bartney',
    title: 'Product Manager at Picko Lab',
    avatar: '/icon/icon-profile1.png',
  },
  {
    cardTitle: 'Satisfied User Here!',
    quote: 'Never thought that with Spend.In managing my business expenses is so easy! Been using this platform for 3 months and still counting!',
    name: 'Natasha Romanoff',
    title: 'Black Widow',
    avatar: '/icon/icon-profile2.png.png',
  },
  {
    cardTitle: 'No doubt, Spend.in is the best!',
    quote: '“The best”! That’s what I want to say to this platform, didn’t know that there’s a platform to help you manage your business expenses like this! Very recommended to you who have a big business!',
    name: 'Moritika Kazuki',
    title: 'Finance Manager at Mangan',
    avatar: '/icon/icon-profile3.png.png',
  },
];

const ArrowLeftIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M15 18L9 12L15 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ArrowRightIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M9 18L15 12L9 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const Testimonials = () => {
  return (
    <section className="bg-[#0D121F] text-white py-20 px-4">
      <div className="container mx-auto text-center">
        <p className="text-purple-400 font-bold mb-2 uppercase tracking-wider">What They Say</p>
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Our User Kind Words</h2>
        <p className="text-gray-400 max-w-2xl mx-auto mb-16">
          Here are some testimonials from our user after using Spend.In to manage their business expenses.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-[#1B2335] p-8 rounded-lg text-left flex flex-col h-full">
              <h3 className="font-bold text-2xl mb-4">{testimonial.cardTitle}</h3>
              <p className="text-white text-lg mb-6 flex-grow">{testimonial.quote}</p>
              <hr className="border-gray-700 my-6" />
              <div className="flex items-center mt-auto">
                <img src={testimonial.avatar} alt={testimonial.name} className="w-12 h-12 rounded-full mr-4" />
                <div>
                  <p className="font-bold text-lg">{testimonial.name}</p>
                  <p className="text-gray-400 text-base">{testimonial.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center items-center gap-4">
            <button className="w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center">
                <ArrowLeftIcon />
            </button>
            <button className="w-14 h-14 rounded-full bg-purple-600 flex items-center justify-center">
                <ArrowRightIcon />
            </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
