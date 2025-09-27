const About = () => {
  return (
    <div className="mt-5">
      {/* Hero / Banner Section */}
      <section className="bg-dark text-white py-5 mt-5">
        <div className="container text-center mt-5">
          <h1 className="display-4 fw-bold">About Money Manager</h1>
          <p className="lead mt-3">
            Discover how Money Manager is helping users achieve financial freedom.
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <h2 className="text-center mb-5">Our Story</h2>
          <p className="text-center mb-4">
            Money Manager was founded in 2022 with a vision to simplify personal finance. 
            Our team of financial experts and tech enthusiasts work tirelessly to create tools 
            that help you track, plan, and grow your wealth.
          </p>
          <div className="row text-center g-4">
            <div className="col-md-4">
              <div className="p-4 border rounded shadow-sm">
                <h5>Mission</h5>
                <p>Empower individuals to take control of their finances easily and efficiently.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="p-4 border rounded shadow-sm">
                <h5>Vision</h5>
                <p>Financial wellness for everyone, accessible via smart, intuitive tools.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="p-4 border rounded shadow-sm">
                <h5>Values</h5>
                <p>Transparency, simplicity, innovation, and user-first approach.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team Section */}
      <section className="py-5">
        <div className="container">
          <h2 className="text-center mb-5">Meet Our Team</h2>
          <div className="row text-center g-4">
            <div className="col-md-3">
              <div className="card h-100 shadow-sm">
                <img 
                  src="https://randomuser.me/api/portraits/men/32.jpg" 
                  className="card-img-top" 
                  alt="Team Member" 
                />
                <div className="card-body">
                  <h5 className="card-title">Subhash Sharma</h5>
                  <p className="card-text">Founder & CEO</p>
                </div>
              </div>
            </div>
            <div className="col-md-3">
              <div className="card h-100 shadow-sm">
                <img 
                  src="https://randomuser.me/api/portraits/women/44.jpg" 
                  className="card-img-top" 
                  alt="Team Member" 
                />
                <div className="card-body">
                  <h5 className="card-title">Priya Verma</h5>
                  <p className="card-text">Head of Product</p>
                </div>
              </div>
            </div>
            <div className="col-md-3">
              <div className="card h-100 shadow-sm">
                <img 
                  src="https://randomuser.me/api/portraits/men/65.jpg" 
                  className="card-img-top" 
                  alt="Team Member" 
                />
                <div className="card-body">
                  <h5 className="card-title">Rohit Kumar</h5>
                  <p className="card-text">Lead Developer</p>
                </div>
              </div>
            </div>
            <div className="col-md-3">
              <div className="card h-100 shadow-sm">
                <img 
                  src="https://randomuser.me/api/portraits/women/25.jpg" 
                  className="card-img-top" 
                  alt="Team Member" 
                />
                <div className="card-body">
                  <h5 className="card-title">Anjali Singh</h5>
                  <p className="card-text">Financial Advisor</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline / Milestones Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <h2 className="text-center mb-5">Our Milestones</h2>
          <div className="row g-4">
            <div className="col-md-3 text-center">
              <h5>2022</h5>
              <p>Company founded with a mission to simplify personal finance.</p>
            </div>
            <div className="col-md-3 text-center">
              <h5>2023</h5>
              <p>Launched first version of Money Manager App with core features.</p>
            </div>
            <div className="col-md-3 text-center">
              <h5>2024</h5>
              <p>Reached 50,000 users and added advanced analytics & reports.</p>
            </div>
            <div className="col-md-3 text-center">
              <h5>2025</h5>
              <p>Expanded services globally and integrated financial goal tracking.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-5 text-center">
        <div className="container">
          <h2 className="mb-4">Join us and take control of your finances!</h2>
          <button className="btn btn-dark btn-lg">Get Started</button>
        </div>
      </section>
    </div>
  );
};

export default About;
