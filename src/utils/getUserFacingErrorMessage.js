const DEFAULT_ERROR_MESSAGE = "Something went wrong. Please try again.";

export const getUserFacingErrorMessage = (error, fallback = DEFAULT_ERROR_MESSAGE) =>
    error?.response?.status === 429 ? "Too many requests. Please wait before trying again." : fallback;
