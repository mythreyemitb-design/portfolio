import "./contact.css";

export default function Contact() {
  return (
    <section id="contact-section">
      <div className="contact-card">

        <h2>Contact me</h2>

        <form className="contact-form">
          <input type="text" placeholder="Name" />
          <input type="email" placeholder="Email" />
          <textarea placeholder="Message"></textarea>
          <button>Send Message</button>
        </form>

      </div>
    </section>
  );
}
