import { useState } from "react";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <main className="contact-page">
      <section className="contact-card">
        <div className="contact-heading">
          <p className="weather-eyebrow">Get in touch</p>
          <h1>Contact Us</h1>
          <p>Have a question or feedback about the weather app? Send us a message.</p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label htmlFor="name">
            Name
            <input
              type="text"
              id="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
          </label>

          <label htmlFor="email">
            Email
            <input
              type="email"
              id="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </label>

          <label htmlFor="message">
            Message
            <textarea
              id="message"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              rows="5"
              required
            />
          </label>

          <button type="submit">Send Message</button>
          {submitted && (
            <p className="contact-success" role="status">
              Thank you! Your message has been submitted.
            </p>
          )}
        </form>
      </section>
    </main>
  );
}

export default Contact;