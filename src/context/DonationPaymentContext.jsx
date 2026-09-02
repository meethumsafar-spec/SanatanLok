import React, { createContext, useContext, useState } from "react";

const DonationPaymentContext = createContext({
    paymentData: {
        qr: "",
        transactionId: "",
        amount: 0,
    },
    setDonationPayment: () => {},
    clearDonationPayment: () => {},
});

export const DonationPaymentProvider = ({ children }) => {
  const [paymentData, setPaymentData] = useState({
    qr: "",
    transactionId: "",
    amount: 0,
  });

  const setDonationPayment = (data) => {
    setPaymentData({
      qr: data?.qr || "",
      transactionId: data?.transactionId || "",
      amount: data?.amount || 0,
    });
  };

  const clearDonationPayment = () => {
    setPaymentData({
      qr: "",
      transactionId: "",
      amount: 0,
    });
  };

  return (
    <DonationPaymentContext.Provider
      value={{
        paymentData,
        setDonationPayment,
        clearDonationPayment,
      }}
    >
      {children}
    </DonationPaymentContext.Provider>
  );
};

export const useDonationPayment = () => {
  const context = useContext(DonationPaymentContext);

  if (!context) {
    throw new Error(
      "useDonationPayment must be used inside DonationPaymentProvider"
    );
  }

  return context;
};