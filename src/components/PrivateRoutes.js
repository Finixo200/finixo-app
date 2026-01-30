import { Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getUser } from "../auth";

function PrivateRoute({ children }) {
  const [loading, setLoading] = useState(true);
  const [isAuth, setIsAuth] = useState(false);

  useEffect(() => {
    async function checkUser() {
      try {
        await getUser(); // Appwrite se current user
        setIsAuth(true);
      } catch (err) {
        setIsAuth(false);
      }

      setLoading(false);
    }

    checkUser();
  }, []);

  if (loading) return <h3>Loading...</h3>;

  return isAuth ? children : <Navigate to="/login" />;
}

export default PrivateRoute;
