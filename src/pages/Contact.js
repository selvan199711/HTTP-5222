import ContactForm from '../components/ContactForm';

const Contact = ({ contact = {}, location = 'Remote' }) => {
  return (
    <div className="page">
      <section className="section contact-section">
        <div className="section__header">
          <h1>Let’s Build Something</h1>
          <p>Reach out for contract work, freelance gigs, or full-time chats.</p>
        </div>
        <div className="contact-grid">
          <div className="contact-card">
            <h2>Contact Info</h2>
            <p>{location}</p>
            {contact.email && <a href={`mailto:${contact.email}`}>{contact.email}</a>}
            {contact.phone && <a href={`tel:${contact.phone}`}>{contact.phone}</a>}
            <div className="pill-list">
              {contact.socials?.map((social) => (
                <a key={social.label} href={social.url} target="_blank" rel="noreferrer">
                  {social.label}
                </a>
              ))}
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </div>
  );
};

export default Contact;
