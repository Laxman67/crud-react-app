import { Outlet, Link } from "react-router";

const Services = () => {
  return (
    <div>
      <h1>Services Page</h1>
      <p>We offer web development services.</p>

      <div>
        <Link to="customer-services">Go to customer-services</Link>
        <Link to="agent-services">Go to agent-services</Link>
      </div>

      <Outlet />
    </div>
  );
};

export default Services;
