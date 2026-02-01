import  {jwtDecode}  from "jwt-decode";

export function getUserFromToken() {
  const token = localStorage.getItem("token");
  if (!token) return null;

  try {
    const decoded = jwtDecode(token);

    return {
      username: decoded.sub,
      roles: decoded.roles || []
    };
  } catch (err) {
    console.error("Invalid token");
    return null;
  }
}
