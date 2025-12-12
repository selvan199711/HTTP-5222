const TestimonialCard = ({ testimonial }) => {
  return (
    <article className="testimonial-card">
      <p className="testimonial-card__text">“{testimonial.text}”</p>
      <div className="testimonial-card__meta">
        <strong>{testimonial.name}</strong>
        <span>{testimonial.role}</span>
      </div>
    </article>
  );
};

export default TestimonialCard;
