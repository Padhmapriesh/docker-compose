import "../css/Contact.css";
import React, { useState } from "react";
import axios from "axios";

const Contact = () => {
  const initialFormData = {
    name: "",
    email: "",
    contact: "",
    subject: "",
    message: "",
  };
  const [formData, setFormData] = useState(initialFormData);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post(
        "https://nalam-backend.onrender.com/send",
        formData
      );
      alert(response.data);
      setFormData(initialFormData);
    } catch (error) {
      console.error("There was an error sending the message!", error);
    } finally {
      setLoading(false); // Reset loading state after API call completes
    }
  };
  return (
    <div className="container contact" id="contact">
      {loading && (
        <div className="loader-container">
          <div className="loader"></div>
        </div>
      )}
      <div className="header">
        <h2>LET'S CONNECT</h2>
        <p>
          We'd love to hear from you and let's make something awesome together
        </p>
      </div>
      <div className="content">
        <div className="contact-info">
          <h3>CAN'T FIND WHAT YOU'RE LOOKING FOR? CONTACT US!</h3>
          <div className="office">
            <h4>Tamilnadu Region Office</h4>
            <p>
              No:42, AC Block, 3rd Cross Street,
              <br />
              6th Main Road, Anna Nagar,
              <br />
              Chennai, TamilNadu - 600040
            </p>
          </div>
          <div className="contact-methods">
            <div className="method">
              <h4>EMAIL US</h4>
              <p>
                <a href="mailto:support@teabench.in">support@teabench.in</a>
              </p>
            </div>
            <div className="method">
              <h4>CALL US</h4>
              <p>
                <a href="tel:+919841784263">+91 9841784263</a>
              </p>
            </div>
          </div>
        </div>
        <div className="contact-form">
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <input
              type="tel"
              name="contact"
              placeholder="Your contact number"
              value={formData.contact}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
              required
            />
            <textarea
              name="message"
              placeholder="Message"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
            <button type="submit" disabled={loading}>
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
