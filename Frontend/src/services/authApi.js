const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api"
).replace(/\/$/, "");

class ApiError extends Error {
  constructor(message, status, details = []) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.details = details;
  }
}

async function request(path, options = {}) {
  let response;

  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {}),
      },
    });
  } catch {
    throw new ApiError(
      "Backend se connection nahi ho pa raha. Please try again.",
      0
    );
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new ApiError(
      data.message || "Something went wrong. Please try again.",
      response.status,
      data.errors || []
    );
  }

  return data;
}

export const registerCustomer = (payload) =>
  request("/auth/register", {
    method: "POST",
    body: JSON.stringify(payload),
  });

export const loginCustomer = (payload) =>
  request("/auth/login", {
    method: "POST",
    body: JSON.stringify(payload),
  });

export const getCurrentCustomer = () => request("/auth/me", { cache: "no-store" });

export const logoutCustomer = () => request("/auth/logout", {
  method: "POST",
  body: JSON.stringify({}),
});

export const updateCustomerProfilePicture = (profilePicture) =>
  request("/auth/profile-picture", {
    method: "PATCH",
    body: JSON.stringify({ profilePicture }),
  });

export { ApiError, API_BASE_URL };
