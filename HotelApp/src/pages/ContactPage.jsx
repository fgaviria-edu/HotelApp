/* export default function ContactPage() {
    return (
        <div>
            ContactPage
        </div>
    );
}
 */
export default function ContactPage() {
  return (
    <div className="w3-container w3-padding-32" id="contact">
      <h2>Contact Us</h2>
      <p>If you have any questions, feel free to reach out to us using the form below.</p>

      <form className="w3-container w3-card-4 w3-padding-16 w3-white">
        <label>Name</label>
        <input className="w3-input w3-border" type="text" placeholder="Your name" />

        <label>Email</label>
        <input className="w3-input w3-border" type="email" placeholder="Your email" />

        <label>Message</label>
        <textarea className="w3-input w3-border" placeholder="Your message" rows="5"></textarea>

        <button className="w3-button w3-black w3-margin-top" type="submit">Send</button>
      </form>
    </div>
  );
}
