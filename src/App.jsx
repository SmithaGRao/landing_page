// import LandingPage from "../LandingPage";

// function App() {
//   return <LandingPage />;
// }

// export default App;

import { useState } from "react";
import LandingPage from "../LandingPage";
import LoginPage from "../LoginPage";

export default function App() {
  const [page, setPage] = useState("landing");

  return (
    <>
      {page === "landing" && <LandingPage goToLogin={() => setPage("login")} />}
      {page === "login" && <LoginPage goToHome={() => setPage("landing")} />}
    </>
  );
}


