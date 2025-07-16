import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import useAuth from "../../hooks/useAuth";
import CheckoutForm from "./CheckoutForm";
import { FaMedal, FaCrown, FaGem } from "react-icons/fa";
import Cover from "../shared/Cover";
import axiosSecure from "../../utils/axiosSecure";

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

const packageDetails = {
  silver: {
    name: "Silver",
    price: 9.99,
    benefits: ["Basic premium meals", "Email support"],
    color: "border-slate-400",
    icon: <FaMedal className="text-slate-400 text-6xl mb-4 drop-shadow-lg" />,
    description: "Access to basic premium meals and support."
  },
  gold: {
    name: "Gold",
    price: 19.99,
    benefits: ["Exclusive meals", "Priority booking", "Phone support"],
    color: "border-amber-400",
    icon: <FaCrown className="text-amber-400 text-6xl mb-4 drop-shadow-lg" />,
    description: "Unlock exclusive meals and priority booking."
  },
  platinum: {
    name: "Platinum",
    price: 29.99,
    benefits: ["All access", "VIP support", "Loyalty rewards"],
    color: "border-purple-500",
    icon: <FaGem className="text-purple-500 text-6xl mb-4 drop-shadow-lg" />,
    description: "All-access pass, VIP support, and loyalty rewards."
  }
};

const Checkout = () => {
  const { packageName } = useParams();
  const { user } = useAuth();
  const [clientSecret, setClientSecret] = useState("");
  const pkg = packageDetails[packageName];

  useEffect(() => {
    if (pkg) {
      axiosSecure.post("/create-payment-intent", {
        amount: pkg.price
      })
        .then(res => setClientSecret(res.data.clientSecret))
        .catch(err => {
          console.error("Failed to get clientSecret:", err);
        });
    }
  }, [pkg]);

  if (!pkg) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-400 text-2xl">
        Invalid package selected.
      </div>
    );
  }

  return (
    <div>
      <Cover
        title="Upgrade Package"
        highlighted={`Checkout ${packageName.charAt(0).toUpperCase() + packageName.slice(1)}`}
        current="Checkout"
      />
      <div className="flex flex-col items-center justify-center px-4 py-8 md:py-16">
        <div
          className={`border-4 ${pkg.color} rounded-3xl p-4 md:p-6 w-full max-w-lg shadow-xl bg-base-100 hover:scale-[1.02] hover:shadow-[0_0_30px_-5px_var(--gold-crayola)] transition-transform`}
        >
          <div className="flex flex-col items-center text-center">
            {pkg.icon}
            <h2 className="text-2xl md:text-3xl font-bold mb-2">{pkg.name} Package</h2>
            <p className="text-lg md:text-xl font-medium mb-4">{pkg.description}</p>
            <p className="text-2xl md:text-3xl font-semibold mb-4 text-green-400">${pkg.price}/month</p>
            <ul className="space-y-2 mb-4">
              {pkg.benefits.map((benefit, idx) => (
                <li key={idx} className="flex items-center justify-center gap-2 text-lg font-semibold">
                  <span className="text-green-400 text-2xl">✔</span> {benefit}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {clientSecret && (
          <div className="mt-10 bg-base-100  rounded p-8 w-full max-w-lg shadow-xl">
            <Elements stripe={stripePromise} options={{ clientSecret }}>
              <CheckoutForm pkg={pkg} user={user} clientSecret={clientSecret} />
            </Elements>
          </div>
        )}
      </div>
    </div>
  );
};

export default Checkout;
