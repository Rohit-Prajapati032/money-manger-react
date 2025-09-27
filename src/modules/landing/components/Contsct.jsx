const Contact = () => {
  return (
    <div className="mt-5">
      {/* Hero / Banner Section */}
      <section className="bg-dark text-white py-5 mt-5">
        <div className="container text-center mt-5">
          <h1 className="display-4 fw-bold">Contact Us</h1>
          <p className="lead mt-3">
            Have any questions or need support? We're here to help!
          </p>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="card shadow-sm p-4">
                <h2 className="mb-4 text-center">Get in Touch</h2>
                <form>
                  <div className="mb-3">
                    <label htmlFor="name" className="form-label">Name</label>
                    <input type="text" className="form-control" id="name" placeholder="Your Name" />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="email" className="form-label">Email</label>
                    <input type="email" className="form-control" id="email" placeholder="Your Email" />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="message" className="form-label">Message</label>
                    <textarea className="form-control" id="message" rows="5" placeholder="Your Message"></textarea>
                  </div>
                  <div className="text-center">
                    <button type="submit" className="btn btn-dark btn-lg">Send Message</button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <h2 className="text-center mb-5">Our Contact Info</h2>
          <div className="row g-4 text-center">
            <div className="col-md-4">
              <div className="card h-100 p-4 shadow-sm">
                <i className="bi bi-geo-alt-fill fs-1 mb-3"></i>
                <h5 className="card-title mb-2">Address</h5>
                <p className="card-text">123 Finance Street, Mumbai, India</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 p-4 shadow-sm">
                <i className="bi bi-telephone-fill fs-1 mb-3"></i>
                <h5 className="card-title mb-2">Phone</h5>
                <p className="card-text">+91 9876543210</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 p-4 shadow-sm">
                <i className="bi bi-envelope-fill fs-1 mb-3"></i>
                <h5 className="card-title mb-2">Email</h5>
                <p className="card-text">support@moneymanager.com</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-5 text-center">
        <div className="container">
          <h2 className="mb-4">Ready to manage your finances?</h2>
          <button className="btn btn-dark btn-lg">Get Started</button>
        </div>
      </section>
    </div>
  );
};

export default Contact;
