// Small helpers to remember who is logged in

// save the token and user after a successful login
export function saveLogin(data) {
  localStorage.setItem("token", data.token);
  localStorage.setItem("user", JSON.stringify(data.user));
}

// read the saved user, or null if nobody is logged in
export function getUser() {
  const text = localStorage.getItem("user");
  if (!text) {
    return null;
  }
  return JSON.parse(text);
}

// forget the login
export function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
}

// where should the user go after logging in?
export function pageAfterLogin(role) {
  // the login page address may be /login?redirect=/doctors/123
  const params = new URLSearchParams(window.location.search);
  const redirect = params.get("redirect");

  // only allow pages of our own website (starts with one "/")
  if (redirect && redirect.startsWith("/") && !redirect.startsWith("//") && !redirect.includes("\\")) {
    return redirect;
  }
  // otherwise open the dashboard of the role
  return "/" + role;
}
