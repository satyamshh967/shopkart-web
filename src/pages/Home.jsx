import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import Navbar from "../components/Navbar";

function Home() {
  const navigate = useNavigate();

  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCustomer = async () => {
      try {
        const response = await api.get("/customers/me");

        setCustomer(response.data.customer);
      } catch (error) {
        navigate("/login", { replace: true });
      } finally {
        setLoading(false);
      }
    };

    fetchCustomer();
  }, [navigate]);

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (!customer) {
    return null;
  }

  return (
    <>
      <Navbar />

      <div className="home-container">
        <div className="home-card">
          <h1>
            Welcome, {customer.fullName}! 👋
          </h1>

          <p>
            You are successfully logged in to ShopKart.
          </p>

          <div className="customer-info">
            <div>
              <strong>Name</strong>
              <span>{customer.fullName}</span>
            </div>

            <div>
              <strong>Email</strong>
              <span>{customer.email}</span>
            </div>

            <div>
              <strong>Phone</strong>
              <span>{customer.phone}</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;