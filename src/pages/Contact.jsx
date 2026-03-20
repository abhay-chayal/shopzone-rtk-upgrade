/**
 * Contact page — simple themed contact information.
 */
const Contact = () => {
  return (
    <div className="contact-page">
      <h1>📬 Contact Us</h1>
      <p style={{ marginTop: "16px" }}>
        Have questions? We'd love to hear from you.
        <br />
        Reach us at{" "}
        <a
          href="mailto:hello@shopzone.dev"
          style={{ color: "var(--accent)", fontWeight: 600 }}
        >
          hello@shopzone.dev
        </a>
      </p>
      <p style={{ marginTop: "16px" }}>
        Monday – Friday, 9am – 6pm IST
      </p>
    </div>
  );
};

export default Contact;