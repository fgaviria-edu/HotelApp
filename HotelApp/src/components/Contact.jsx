import React from 'react';

export default function Contact() {
  return (
    <div className="w3-container" id="contact">
      <h2>Contact</h2>
      <p>If you have any questions, do not hesitate to ask them.</p>
      <p>
        <i className="fa fa-map-marker w3-text-red" style={{ width: '30px' }}></i> Chicago, US
      </p>
      <p>
        <i className="fa fa-phone w3-text-red" style={{ width: '30px' }}></i> Phone: +00 151515
      </p>
      <p>
        <i className="fa fa-envelope w3-text-red" style={{ width: '30px' }}></i> Email: mail@mail.com
      </p>

      <form>
        <p>
          <label htmlFor="name">Name</label>
          <input
            id="name"
            className="w3-input w3-padding-16 w3-border"
            type="text"
            placeholder="Name"
            required
            name="Name"
            autoComplete="name"
          />
        </p>
        <p>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            className="w3-input w3-padding-16 w3-border"
            type="email"
            placeholder="Email"
            required
            name="Email"
            autoComplete="email"
          />
        </p>
        <p>
          <label htmlFor="message">Message</label>
          <input
            id="message"
            className="w3-input w3-padding-16 w3-border"
            type="text"
            placeholder="Message"
            required
            name="Message"
          />
        </p>
        <p>
          <button className="w3-button w3-black w3-padding-large" type="submit">
            SEND MESSAGE
          </button>
        </p>
      </form>
    </div>
  );
}

