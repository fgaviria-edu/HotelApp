import React, { useState } from 'react';

const slides = [
    { src: 'https://www.w3schools.com/w3images/livingroom.jpg', label: 'Living Room' },
    { src: 'https://www.w3schools.com/w3images/diningroom.jpg', label: 'Dining Room' },
    { src: 'https://www.w3schools.com/w3images/bedroom.jpg', label: 'Bedroom' },
    { src: 'https://www.w3schools.com/w3images/livingroom2.jpg', label: 'Living Room II' },
];

export default function RoomDetail() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [showSubscribe, setShowSubscribe] = useState(false);

    return (
        <div className="w3-content w3-border-left w3-border-right" style={{ display: 'flex' }}>
            {/* Sidebar */}
            <nav className="w3-sidebar w3-light-grey w3-collapse w3-top" style={{ zIndex: 3, width: '260px' }}>
                <div className="w3-container w3-padding-16">
                    <h3>Rental</h3>
                    <h3>from $99</h3>
                    <h6>per night</h6>
                    <hr />
                    <form>
                        <p><label><i className="fa fa-calendar-check-o"></i> Check In</label></p>
                        <input className="w3-input w3-border" type="text" placeholder="DD MM YYYY" name="CheckIn" required />
                        <p><label><i className="fa fa-calendar-o"></i> Check Out</label></p>
                        <input className="w3-input w3-border" type="text" placeholder="DD MM YYYY" name="CheckOut" required />
                        <p><label><i className="fa fa-male"></i> Adults</label></p>
                        <input className="w3-input w3-border" type="number" defaultValue="1" name="Adults" min="1" max="6" />
                        <p><label><i className="fa fa-child"></i> Kids</label></p>
                        <input className="w3-input w3-border" type="number" defaultValue="0" name="Kids" min="0" max="6" />
                        <p>
                            <button className="w3-button w3-block w3-green w3-left-align" type="submit">
                                <i className="fa fa-search w3-margin-right"></i> Search availability
                            </button>
                        </p>
                    </form>
                </div>
                <div className="w3-bar-block">
                    <a href="#apartment" className="w3-bar-item w3-button w3-padding-16"><i className="fa fa-building"></i> Apartment</a>
                    <button onClick={() => setShowSubscribe(true)} className="w3-bar-item w3-button w3-padding-16">
                        <i className="fa fa-rss"></i> Subscribe
                    </button>
                    <a href="#contact" className="w3-bar-item w3-button w3-padding-16"><i className="fa fa-envelope"></i> Contact</a>
                </div>
            </nav>

            {/* Main Content */}
            <div className="w3-main w3-white" style={{ marginLeft: '260px', width: '100%' }}>
                <div className="w3-container" id="apartment">
                    <h2 className="w3-text-green">The Apartment</h2>

                    {/* Slideshow */}
                    <div className="w3-display-container">
                        <img src={slides[currentSlide].src} alt={slides[currentSlide].label} style={{ width: '100%', marginBottom: '-6px' }} />
                        <div className="w3-display-bottomleft w3-container w3-black">
                            <p>{slides[currentSlide].label}</p>
                        </div>
                    </div>

                    {/* Thumbnails */}
                    <div className="w3-row-padding w3-section">
                        {slides.map((slide, index) => (
                            <div className="w3-col s3" key={index}>
                                <img
                                    className={`demo w3-opacity ${currentSlide === index ? 'w3-opacity-off' : ''}`}
                                    src={slide.src}
                                    alt={slide.label}
                                    style={{ width: '100%', cursor: 'pointer' }}
                                    title={slide.label}
                                    onClick={() => setCurrentSlide(index)}
                                />
                            </div>
                        ))}
                    </div>

                    {/* Details */}
                    <div className="w3-container">
                        <h4><strong>The space</strong></h4>
                        <div className="w3-row w3-large">
                            <div className="w3-col s6">
                                <p><i className="fa fa-fw fa-male"></i> Max people: 4</p>
                                <p><i className="fa fa-fw fa-bath"></i> Bathrooms: 2</p>
                                <p><i className="fa fa-fw fa-bed"></i> Bedrooms: 1</p>
                            </div>
                            <div className="w3-col s6">
                                <p><i className="fa fa-fw fa-clock-o"></i> Check In: After 3PM</p>
                                <p><i className="fa fa-fw fa-clock-o"></i> Check Out: 12PM</p>
                            </div>
                        </div>
                        <hr />

                        <h4><strong>Amenities</strong></h4>
                        <div className="w3-row w3-large">
                            <div className="w3-col s6">
                                <p><i className="fa fa-fw fa-shower"></i> Shower</p>
                                <p><i className="fa fa-fw fa-wifi"></i> WiFi</p>
                                <p><i className="fa fa-fw fa-tv"></i> TV</p>
                            </div>
                            <div className="w3-col s6">
                                <p><i className="fa fa-fw fa-cutlery"></i> Kitchen</p>
                                <p><i className="fa fa-fw fa-thermometer"></i> Heating</p>
                                <p><i className="fa fa-fw fa-wheelchair"></i> Accessible</p>
                            </div>
                        </div>
                        <hr />

                        <h4><strong>Extra Info</strong></h4>
                        <p>Our apartment is really clean and we like to keep it that way. Enjoy the lorem ipsum dolor sit amet...</p>
                        <p>We accept: <i className="fa fa-credit-card w3-large"></i> <i className="fa fa-cc-mastercard w3-large"></i> <i className="fa fa-cc-amex w3-large"></i> <i className="fa fa-cc-visa w3-large"></i> <i className="fa fa-cc-paypal w3-large"></i></p>
                        <hr />

                        <h4><strong>Rules</strong></h4>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit...</p>
                        <p>Subscribe to receive updates on available dates and special offers.</p>
                        <button className="w3-button w3-green w3-third" onClick={() => setShowSubscribe(true)}>Subscribe</button>
                    </div>
                    <hr />

                    {/* Contact */}
                    <div className="w3-container" id="contact">
                        <h2>Contact</h2>
                        <p><i className="fa fa-map-marker" style={{ width: '30px' }}></i> Chicago, US</p>
                        <p><i className="fa fa-phone" style={{ width: '30px' }}></i> Phone: +00 151515</p>
                        <p><i className="fa fa-envelope" style={{ width: '30px' }}></i> Email: mail@mail.com</p>
                        <p>Questions? Go ahead, ask them:</p>
                        <form>
                            <p><input className="w3-input w3-border" type="text" placeholder="Name" required name="Name" /></p>
                            <p><input className="w3-input w3-border" type="text" placeholder="Email" required name="Email" /></p>
                            <p><input className="w3-input w3-border" type="text" placeholder="Message" required name="Message" /></p>
                            <button type="submit" className="w3-button w3-green w3-third">Send a Message</button>
                        </form>
                    </div>

                    <footer className="w3-container w3-padding-16" style={{ marginTop: '32px' }}>
                        Powered by <a href="https://www.w3schools.com/w3css/default.asp" target="_blank" className="w3-hover-text-green">w3.css</a>
                    </footer>
                </div>
            </div>

            {/* Subscribe Modal */}
            {showSubscribe && (
                <div className="w3-modal" style={{ display: 'block' }}>
                    <div className="w3-modal-content w3-animate-top w3-card-4">
                        <header className="w3-container w3-green">
                            <span
                                onClick={() => setShowSubscribe(false)}
                                className="w3-button w3-display-topright"
                                title="Close Modal"
                                style={{ fontSize: '24px', cursor: 'pointer' }}
                            >
                                &times;
                            </span>
                            <h2>Subscribe</h2>
                        </header>
                        <div className="w3-container">
                            <p>Enter your email to receive updates and special offers:</p>
                            <form
                                onSubmit={e => {
                                    e.preventDefault();
                                    setShowSubscribe(false);
                                    // You can add your subscribe logic here
                                }}
                            >
                                <input
                                    className="w3-input w3-border"
                                    type="email"
                                    placeholder="Your Email"
                                    required
                                    name="subscribeEmail"
                                    style={{ marginBottom: '16px' }}
                                />
                                <button type="submit" className="w3-button w3-green">Subscribe</button>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}