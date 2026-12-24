// One helper to talk to our Express server, used by every page

// the server address comes from the environment file
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// path: "/doctors", method: "GET" / "POST" ..., body: data to send
export async function apiRequest(path, method, body) {
  // the settings for fetch
  const options = {
    method: method || "GET",
    headers: { "Content-Type": "application/json" },
  };

  // add the login token if the user is logged in
  const token = localStorage.getItem("token");
  if (token) {
    options.headers.Authorization = "Bearer " + token;
  }

  // data must be sent as JSON text
  if (body) {
    options.body = JSON.stringify(body);
  }

  let response;
  try {
    response = await fetch(API_URL + "/api" + path, options);
  } catch (error) {
    // the server is off or there is no internet
    throw new Error("Cannot reach the server, please try again");
  }

  // read the answer (use an empty object if it is not JSON)
  let data = {};
  try {
    data = await response.json();
  } catch (error) {
    data = {};
  }

  // status codes like 400 or 500 are errors
  if (response.ok === false) {
    // 401 means the token is bad or old, so forget it
    if (response.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    }
    const error = new Error(data.message || "Something went wrong");
    error.status = response.status;
    throw error;
  }

  return data;
}
