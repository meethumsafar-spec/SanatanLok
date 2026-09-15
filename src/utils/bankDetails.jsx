const bankDetails = {
  bankName: import.meta.env.VITE_BANK_NAME,
  accountName: import.meta.env.VITE_BANK_ACCOUNT_NAME,
  accountNumber: import.meta.env.VITE_BANK_ACCOUNT_NUMBER,
  ifsc: import.meta.env.VITE_BANK_IFSC,
  branch: import.meta.env.VITE_BANK_BRANCH,
  address: import.meta.env.VITE_BANK_ADDRESS,
};

export default bankDetails;