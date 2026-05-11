import PageTitle from "../components/PageTitle.jsx";

function Contact() {
  return (
    <main className="page">
      <PageTitle
        eyebrow="Contact"
        title="Get in touch with Victory Football Academy"
        text="Ready to join training? Send your details or visit the ground to learn about batches, timings, and registration."
      />

      <section className="contact-layout">
        <form className="contact-form">
          <label>
            Player Name
            <input type="text" placeholder="Enter player name" />
          </label>
          <label>
            Age Group
            <select defaultValue="">
              <option value="" disabled>Select age group</option>
              <option>Under 10</option>
              <option>Under 13</option>
              <option>Under 16</option>
              <option>Under 19</option>
            </select>
          </label>
          <label>
            Message
            <textarea placeholder="Tell us what training you are interested in" />
          </label>
          <button className="primary-btn" type="button">Send Enquiry</button>
        </form>

        <div className="contact-card">
          <h2>Academy Details</h2>
          <p>Email: herymugalama@gmail.com</p>
          <p>Phone: 889160788</p>
          <p>Location: Ernakulam Sports Ground, Kerala</p>
          <p>Hours: Monday to Saturday, 8:00 AM - 7:00 PM</p>
        </div>
      </section>
    </main>
  );
}

export default Contact;
