import React from 'react';
import { useNavigate } from 'react-router';
import { FaCrown, FaGem, FaMedal } from 'react-icons/fa';

const packages = [
  {
    name: 'Silver',
    price: 9.99,
    color: 'border-slate-400',
    icon: <FaMedal className="text-slate-400 text-5xl mb-4" />,
    description: 'Access to basic premium meals and support.'
  },
  {
    name: 'Gold',
    price: 19.99,
    color: 'border-amber-400',
    icon: <FaCrown className="text-amber-400 text-5xl mb-4" />,
    description: 'Unlock exclusive meals and priority booking.'
  },
  {
    name: 'Platinum',
    price: 29.99,
    color: 'border-purple-500',
    icon: <FaGem className="text-purple-500 text-5xl mb-4" />,
    description: 'All-access pass, VIP support, and loyalty rewards.'
  }
];

const Membership = () => {
  const navigate = useNavigate();

  return (
    <section className="py-16">
      <div className="container max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12 tracking-wide text-[#d5b277]">
          Upgrade Your Membership
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {packages.map((pkg) => (
            <div
              key={pkg.name}
              onClick={() => navigate(`/checkout/${pkg.name.toLowerCase()}`)}
              className={`border-2 bg-base-100 ${pkg.color} rounded-2xl p-8 flex flex-col items-center cursor-pointer hover:scale-[1.03] transition-transform hover:shadow-[0_0_30px_-5px_var(--gold-crayola)]`}
            >
              {pkg.icon}
              <h3 className="text-2xl font-semibold mb-2">{pkg.name} Package</h3>
              <p className="text-lg mb-6 text-center">{pkg.description}</p>
              <span className="text-3xl font-bold">${pkg.price}/mo</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Membership;
