import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";
import { ROUTES } from "../../../constant/routes";

const PublicRoute = ({ element }: { element: JSX.Element }) => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (currentUser === undefined) {
      return;
    }
    if (currentUser) {
      navigate(ROUTES.HOME, { replace: true }); // Redirect logged-in users to the home page
    }
  }, [currentUser, navigate]);

  return !currentUser ? element : null;
};

export default PublicRoute;
