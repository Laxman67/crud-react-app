import {
  BrowserRouter,
  Routes,
  Route,
  useParams,
  useSearchParams,
} from "react-router-dom";
import Services from "./pages/Services.jsx";
import Contact from "./pages/Contact.jsx";
import About from "./pages/About.jsx";
import Home from "./pages/Home.jsx";
import NavigationLink from "./components/NavigationLink.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Login from "./pages/Login.jsx";
import { lazy, Suspense } from "react";

const UserList = lazy(() => import("./components/UserList.jsx"));

const UserRegistration = () => {
  // const { id } = useParams();
  const [searchParams] = useSearchParams();
  const category = searchParams.get("category");
  const name = searchParams.get("name");

  return (
    <>
      <h1>User Registration</h1>
      {/* <h3>{id}</h3> */}
      <h3>category: {category}</h3>
      <h3>name:{name}</h3>
    </>
  );
};

export default function App() {
  return (
    <div>
      <NavigationLink />
      <Routes>
        <Route path="/" element={<Home />}>
          <Route
            path="user-list"
            element={
              <Suspense fallback={<h1>Loading...</h1>}>
                <UserList />
              </Suspense>
            }
          />
          <Route
            path="user-registration/user"
            element={
              <ProtectedRoute>
                <UserRegistration />
              </ProtectedRoute>
            }
          />
        </Route>
        <Route path="/services" element={<Services />}>
          <Route
            path="customer-services"
            element={<h1>customer-services</h1>}
          />
          <Route path="agent-services" element={<h1>agent-services</h1>} />
        </Route>
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </div>
  );
}
