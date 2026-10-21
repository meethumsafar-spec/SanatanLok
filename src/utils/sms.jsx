import axios from "./axios";

export const sendOTP = async ({ phone = "" } = {}) => {
  if (typeof phone !== "string" || !/^\+[1-9]\d{7,14}$/.test(phone)) {
    return {
      statusCode: false,
      message: "Enter a valid phone number with country code.",
      data: null,
    };
  }

  try {
    const { data: response } = await axios.post("/sms/send", { to: phone });

    return {
      statusCode: response?.success === true,
      message: response?.message ?? "OTP sent successfully.",
      data: response?.data
        ? {
            tempToken: response.data.tempToken ?? null,
            status: response.data.status ?? null,
          }
        : null,
    };
  } catch (error) {
    return {
      statusCode: false,
      message: error?.response?.data?.message ?? "Unable to send OTP. Please try again.",
      data: null,
    };
  }
};

export const verifyOTP = async ({ tempToken = "", otp = "" } = {}) => {
  if (!tempToken || typeof otp !== "string" || !/^\d{6}$/.test(otp)) {
    return {
      statusCode: false,
      message: "A valid token and 6-digit OTP are required.",
      data: null,
    };
  }

  try {
    const { data: response } = await axios.post("/sms/validate", { tempToken, otp });

    return {
      statusCode: response?.success === true,
      message: response?.message ?? "OTP verified successfully.",
      data: response?.data ?? null,
    };
  } catch (error) {
    return {
      statusCode: false,
      message: error?.response?.data?.message ?? "Unable to verify OTP. Please try again.",
      data: null,
    };
  }
};