import { useEffect, useCallback } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import debounce from "lodash.debounce";

const ResponsiveRedirect = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Determine the screen width and update the status
  const checkScreenWidth = useCallback(() => {
    const screenWidth = window.innerWidth;
    const newIsDesktop = screenWidth >= 768;

    let hasMobilePath = false;

    if (
      location.pathname.indexOf("/m/") > -1 ||
      location.pathname.slice(-2) === "/m"
    ) {
      hasMobilePath = true;
    }
    if (newIsDesktop) {
      if (hasMobilePath) {
        navigate(location.pathname.slice(3));
      } else {
        navigate(location.pathname);
      }
    } else {
      if (hasMobilePath) {
        navigate(location.pathname);
      } else {
        if (location.pathname === "/") {
          navigate("/m");
        } else {
          navigate("/m" + location.pathname);
        }
      }
    }
  }, []);

  useEffect(() => {
    // Anti-shake processing, only triggered once within 250ms
    const debouncedCheck = debounce(checkScreenWidth, 250);

    // Initial inspection
    checkScreenWidth();

    // Add resize listener
    window.addEventListener("resize", debouncedCheck);

    // Cleanup Function
    return () => {
      window.removeEventListener("resize", debouncedCheck);
      debouncedCheck.cancel();
    };
  }, [checkScreenWidth]);

  return null; // This component does not render anything.
};

export default ResponsiveRedirect;
