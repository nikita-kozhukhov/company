export const mockLogin = async (email, password) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (email === "a@a.a" && password === "123456") {
        resolve({ success: true });
      } else {
        reject(new Error("Invalid data"));
      }
    }, 1000);
  });
};

export const mockVerify2FA = async (code) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (code === "123456") resolve({ success: true });
      else reject(new Error("Invalid code"));
    }, 1000);
  });
};
