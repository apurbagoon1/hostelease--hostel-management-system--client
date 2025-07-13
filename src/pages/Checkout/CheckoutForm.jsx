import React from "react";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import Swal from "sweetalert2";
import axios from "axios";
import { useNavigate } from "react-router";

const CheckoutForm = ({ pkg, user, clientSecret }) => {
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    const card = elements.getElement(CardElement);
    const { paymentMethod, error } = await stripe.createPaymentMethod({
      type: "card",
      card
    });

    if (error) {
      Swal.fire("Error", error.message, "error");
      return;
    }

    const { paymentIntent, error: confirmError } = await stripe.confirmCardPayment(
      clientSecret,
      { payment_method: paymentMethod.id }
    );

    if (confirmError) {
      Swal.fire("Payment Failed", confirmError.message, "error");
      return;
    }

    if (paymentIntent.status === "succeeded") {
      await axios.post("http://localhost:5000/payments", {
        userEmail: user.email,
        package: pkg.name,
        amount: pkg.price,
        transactionId: paymentIntent.id
      });

      Swal.fire({
        icon: 'success',
        title: 'Payment Successful!',
        text: `You are now a ${pkg.name} member.`,
        timer: 2000,
        showConfirmButton: false
      });

      setTimeout(() => navigate('/dashboard'), 2100);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="p-4 border border-gray-500/50 rounded bg-base-100 shadow-sm">
        <CardElement
          options={{
            style: {
              base: {
                fontSize: '16px',
                color: 'gray',
                '::placeholder': { color: 'gray' }
              },
              invalid: { color: '#e5424d' }
            }
          }}
        />
      </div>

      <button
        type="submit"
        disabled={!stripe}
        className="w-full py-3 bg-gradient-to-r from-[#e4c590] to-[#e4c59080] text-black rounded uppercase font-semibold tracking-wider hover:scale-[1.02] hover:opacity-80 cursor-pointer transition-transform duration-300"
      >
        Pay ${pkg.price}
      </button>
    </form>
  );
};

export default CheckoutForm;
