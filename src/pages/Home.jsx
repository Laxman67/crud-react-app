import { useContext } from "react";
import { Outlet, Link } from "react-router-dom";
import { DataContext } from "../context/DataContext";
import { useSearchParams } from "react-router";

const Home = () => {
  return (
    <div>
      <h1>Home Page</h1>

      {/* <button onClick={setDataRemotely}>Click</button> */}

      <Link to="user-list">Go to User Page</Link>
      <Link to="user-registration/user?category=admin">
        Go to User Registration
      </Link>
      <p>Welcome to our website 🚀</p>
      <Outlet />
    </div>
  );
};

export default Home;
