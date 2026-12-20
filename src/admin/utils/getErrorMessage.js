export const getErrorMessage = (error) =>
    error?.response?.status === 429
        ? "Too many requests. Please wait before trying again."
        : "Something went wrong. Please try again.";
