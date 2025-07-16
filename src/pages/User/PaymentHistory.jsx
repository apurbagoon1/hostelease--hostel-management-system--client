import React from "react";
import { useQuery } from "@tanstack/react-query";
import useAuth from "../../hooks/useAuth";
import Loading from "../shared/Loading";
import PaginatedTable from "../shared/PaginatedTable";
import axiosSecure from "../../utils/axiosSecure";

const PaymentHistory = () => {
  const { user } = useAuth();

  const { data: payments = [], isLoading } = useQuery({
    queryKey: ["payments", user?.email],
    enabled: !!user?.email,
    queryFn: async () => {
      const res = await axiosSecure.get("https://hostelease-server.vercel.app/payments");
      return res.data.filter(payment => payment.userEmail === user?.email);
    }
  });

  if (isLoading) return <Loading />;

  return (
    <div className="overflow-x-auto mt-4">
      <h2 className="text-2xl font-bold mb-6 text-[#d5b277]">Payment History</h2>

      <PaginatedTable
        data={payments}
        columns={["Package", "Amount", "Transaction ID", "Date"]}
        renderRow={(payment) => (
          <tr
            key={payment._id}
            className="border-b border-gray-500/50 hover:bg-gray-100 dark:hover:bg-gray-700 transition"
          >
            <td className="py-3 px-4">{payment.package}</td>
            <td className="py-3 px-4">${payment.amount.toFixed(2)}</td>
            <td className="py-3 px-4">
              <span className="block max-w-xs truncate" title={payment.transactionId}>
                {payment.transactionId}
              </span>
            </td>
            <td className="py-3 px-4">
              {new Date(payment.date).toLocaleDateString()}{" "}
              {new Date(payment.date).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
            </td>
          </tr>
        )}
      />
    </div>
  );
};

export default PaymentHistory;
