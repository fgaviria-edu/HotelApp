import React from 'react';

export default function About() {
  return (
    <>
      <div className="w3-row-padding" id="about">
        <div className="w3-col l4 s12">
          <h3>About</h3>
          <h6>
            Our hotel is one of a kind. It is truly amazing. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua...
          </h6>
          <p>
            We accept:{' '}
            <i className="fa fa-credit-card w3-large"></i>{' '}
            <i className="fa fa-cc-mastercard w3-large"></i>{' '}
            <i className="fa fa-cc-amex w3-large"></i>{' '}
            <i className="fa fa-cc-visa w3-large"></i>{' '}
            <i className="fa fa-cc-paypal w3-large"></i>
          </p>
        </div>
        <div className="w3-col l8 s12">
          <img
            src="https://www.w3schools.com/w3images/map.jpg"
            className="w3-image w3-greyscale"
            style={{ width: '100%' }}
            alt="Hotel location map"
          />
        </div>
      </div>

      <div className="w3-row-padding w3-large w3-center" style={{ margin: '32px 0' }}>
        <div className="w3-third">
          <i className="fa fa-map-marker w3-text-red"></i> 423 Some adr, Chicago, US
        </div>
        <div className="w3-third">
          <i className="fa fa-phone w3-text-red"></i> Phone: +00 151515
        </div>
        <div className="w3-third">
          <i className="fa fa-envelope w3-text-red"></i> Email: mail@mail.com
        </div>
      </div>

      <div className="w3-panel w3-red w3-leftbar w3-padding-32">
        <h6>
          <i className="fa fa-info w3-deep-orange w3-padding w3-margin-right"></i> On demand, we can offer playstation, babycall, children care, dog equipment, etc.
        </h6>
      </div>
    </>
  );
}
