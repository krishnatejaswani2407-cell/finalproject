import { createContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("currentUser")) || null
  );

  // ✅ FETCH USERS FROM JSON
  useEffect(() => {
    fetch("/data/users.json")
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch(() => console.log("Fetch failed"));
  }, []);

  // ✅ LOGIN
  const login = (form) => {
    const storedUsers = JSON.parse(localStorage.getItem("users")) || users;

    const found = storedUsers.find(
      (u) =>
        u.email === form.email &&
        u.password === form.password &&
        u.role === form.role
    );

    if (found) {
      setUser(found);
      localStorage.setItem("currentUser", JSON.stringify(found));

      navigate(found.role === "admin" ? "/admin" : "/user");
    } else {
      alert("Invalid credentials");
    }
  };

  // ✅ SIGNUP
  const signup = (form) => {
    let storedUsers = JSON.parse(localStorage.getItem("users")) || users;

    if (storedUsers.some((u) => u.email === form.email)) {
      alert("Email already exists!");
      return;
    }

    storedUsers.push(form);

    localStorage.setItem("users", JSON.stringify(storedUsers));

    alert("Signup Successful!");
    navigate("/");
  };

  const logout = () => {
    localStorage.removeItem("currentUser");
    setUser(null);
    navigate("/");
  };

  return (
    <AuthContext.Provider value={{ user, login, signup }}>
      {children}
    </AuthContext.Provider>
  );
};