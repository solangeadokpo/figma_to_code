import React from 'react';

const processData = [
  {
    title: 'Register your Spend.In account.',
  },
  {
    title: 'Fill in the list of your business expenses.',
  },
  {
    title: 'Done, let\'s continue the work.',
  },
];

const Process = () => {
  return (
    <section className="bg-slate-900 text-white py-20 px-4">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <div className="md:w-1/2 flex justify-center">
            <div className="max-w-md">
              <img src="/img/Content2.png" alt="Process illustration" className="w-full rounded-lg shadow-lg" />
            </div>
          </div>

          <div className="md:w-1/2">
            <div className="mb-12">
              <p className="text-purple-400 font-bold mb-2">HOW IT WORKS</p>
              <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
                Few Easy Steps and Done
              </h2>
              <p className="text-gray-400 text-lg">
                In just few easy step, you are all set to manage your business finances. Manage all expenses with Spend.In all in one place.
              </p>
            </div>

            <div className="relative">
              <div className="absolute left-5 top-0 h-full border-l-2 border-dashed border-gray-700" style={{ transform: 'translateY(0)' }}></div>

              <div className="space-y-10">
                {processData.map((item, index) => (
                  <div key={index} className="flex items-center relative pl-16">
                    <div className="absolute left-0 bg-purple-600 h-10 w-10 rounded-full flex items-center justify-center font-bold flex-shrink-0">
                      {index + 1}
                    </div>
                    <p className="font-semibold text-lg">{item.title}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
