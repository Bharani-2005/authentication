import { useState, useEffect } from "react";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Dashboard from "./components/Dashboard";
import Navbar from "./components/Navbar";

function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("login");
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const savedUser = localStorage.getItem("authUser");
    const savedTheme = localStorage.getItem("theme");

    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedTheme) setTheme(savedTheme);
  }, []);

  useEffect(() => {
    document.body.className = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  // 🔐 LOGIN WITH ROLE
  const login = (email, password) => {
    if (!email || !password) return;

    const role = email === "admin@gmail.com" ? "admin" : "user";

    const loggedUser = { email, role };
    setUser(loggedUser);
    localStorage.setItem("authUser", JSON.stringify(loggedUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("authUser");
  };

  if (!user) {
    return page === "login" ? (
      <Login login={login} switchPage={() => setPage("signup")} />
    ) : (
      <Signup switchPage={() => setPage("login")} />
    );
  }

  return (
    <>
      <Navbar
        user={user}
        logout={logout}
        theme={theme}
        toggleTheme={() =>
          setTheme(theme === "light" ? "dark" : "light")
        }
      />
      <Dashboard user={user} />
    </>
  );
}

export default App;
