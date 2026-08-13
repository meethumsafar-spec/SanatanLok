import React, {
  createContext,
  useContext,
  useState,
} from "react";

const PaymentContext = createContext(null);

export const PaymentProvider = ({ children }) => {
  const [payment, setPayment] = useState({
    user: {
      name: "",
      email: "",
      phone: "",
    },

    amount: 0,

    paymentProvider: "",

    transaction: {
      transactionId: "",
      orderId: "",
      paymentId: "",
      signature: "",
      status: "pending",
    },

    createdAt: null,
  });

  // Set complete payment information
  const setPaymentInfo = (data) => {
    setPayment((prev) => ({
      ...prev,
      ...data,
    }));
  };

  // Set user information
  const setUserDetails = (user) => {
    setPayment((prev) => ({
      ...prev,

      user: {
        ...prev.user,
        ...user,
      },
    }));
  };

  // Set amount
  const setAmount = (amount) => {
    setPayment((prev) => ({
      ...prev,
      amount,
    }));
  };

  // Set payment provider
  const setPaymentProvider = (provider) => {
    setPayment((prev) => ({
      ...prev,
      paymentProvider: provider,
    }));
  };

  // Set transaction information
  const setTransaction = (transaction) => {
    setPayment((prev) => ({
      ...prev,

      transaction: {
        ...prev.transaction,
        ...transaction,
      },

      createdAt: new Date().toISOString(),
    }));
  };

  // Clear payment
  const clearPayment = () => {
    setPayment({
      user: {
        name: "",
        email: "",
        phone: "",
      },

      amount: 0,

      paymentProvider: "",

      transaction: {
        transactionId: "",
        orderId: "",
        paymentId: "",
        signature: "",
        status: "pending",
      },

      createdAt: null,
    });
  };

  return (
    <PaymentContext.Provider
      value={{
        payment,
        setPayment,
        setPaymentInfo,
        setUserDetails,
        setAmount,
        setPaymentProvider,
        setTransaction,
        clearPayment,
      }}
    >
      {children}
    </PaymentContext.Provider>
  );
};

export const usePayment = () => {
  const context = useContext(PaymentContext);

  if (!context) {
    throw new Error(
      "usePayment must be used inside PaymentProvider"
    );
  }

  return context;
};

export default PaymentContext;