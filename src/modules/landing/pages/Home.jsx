
const Home = () => {
  return (
    <div className="mt-5">

      {/* Hero Section */}
      <section className="bg-primary text-white py-5 mt-5">
        <div className="container d-flex flex-column flex-md-row align-items-center mt-5">
          <div className="text-center text-md-start mb-4 mb-md-0">
            <h1 className="display-4 fw-bold">Manage Your Money Effortlessly</h1>
            <p className="lead">
              Track your expenses, plan your budget, and reach your financial goals with ease.
            </p>
            <button className="btn btn-light btn-lg">Get Started</button>
          </div>
          <div className="ms-md-5 text-center">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              alt="Money Management"
              className="img-fluid"
              style={{ maxHeight: '250px' }}
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <h2 className="text-center mb-5">App Features</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100 text-center shadow-sm">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/2331/2331947.png"
                  className="card-img-top mx-auto mt-4"
                  alt="Track Expenses"
                  style={{ width: '80px', height: '80px' }}
                />
                <div className="card-body">
                  <h5 className="card-title">Track Expenses</h5>
                  <p className="card-text">
                    Easily track your daily expenses and stay in control of your spending.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 text-center shadow-sm">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/2942/2942989.png"
                  className="card-img-top mx-auto mt-4"
                  alt="Budget Planning"
                  style={{ width: '80px', height: '80px' }}
                />
                <div className="card-body">
                  <h5 className="card-title">Budget Planning</h5>
                  <p className="card-text">
                    Plan your monthly budget and maximize your savings effortlessly.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 text-center shadow-sm">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                  className="card-img-top mx-auto mt-4"
                  alt="Financial Reports"
                  style={{ width: '80px', height: '80px' }}
                />
                <div className="card-body">
                  <h5 className="card-title">Financial Reports</h5>
                  <p className="card-text">
                    Get detailed financial reports and analytics to understand your finances better.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 text-center shadow-sm">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/3135/3135810.png"
                  className="card-img-top mx-auto mt-4"
                  alt="Goal Setting"
                  style={{ width: '80px', height: '80px' }}
                />
                <div className="card-body">
                  <h5 className="card-title">Goal Setting</h5>
                  <p className="card-text">
                    Set financial goals and track progress to stay motivated and on track.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 text-center shadow-sm">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/3135/3135798.png"
                  className="card-img-top mx-auto mt-4"
                  alt="Notifications"
                  style={{ width: '80px', height: '80px' }}
                />
                <div className="card-body">
                  <h5 className="card-title">Notifications</h5>
                  <p className="card-text">
                    Receive reminders and notifications for bills and important transactions.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 text-center shadow-sm">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/3135/3135800.png"
                  className="card-img-top mx-auto mt-4"
                  alt="Multi-platform Access"
                  style={{ width: '80px', height: '80px' }}
                />
                <div className="card-body">
                  <h5 className="card-title">Multi-platform Access</h5>
                  <p className="card-text">
                    Access your account from mobile, tablet, or desktop anytime, anywhere.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6 mb-4 mb-md-0">
              <img
                src="https://cdn-icons-png.flaticon.com/512/1055/1055646.png"
                alt="About Money Manager"
                className="img-fluid rounded shadow"
              />
            </div>
            <div className="col-md-6">
              <h2 className="mb-4">Why Choose Money Manager?</h2>
              <p>
                Money Manager App is your smart financial companion. It helps you organize your income and expenses,
                reduce unnecessary spending, and achieve your financial goals efficiently.
              </p>
              <p>
                With a clean interface, intuitive features, detailed analytics, and personalized insights, staying
                on top of your finances has never been easier.
              </p>
              <p>
                Join thousands of satisfied users who are achieving financial freedom and smarter money management
                every day.
              </p>
              <button className="btn btn-primary">Learn More</button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <h2 className="text-center mb-5">What Our Users Say</h2>
          <div className="row g-4 text-center">
            <div className="col-md-4">
              <div className="card h-100 shadow-sm p-4">
                <img
                  src="https://randomuser.me/api/portraits/women/44.jpg"
                  className="rounded-circle mb-3"
                  alt="User 1"
                  style={{ width: '80px', height: '80px' }}
                />
                <h5 className="card-title">Priya Sharma</h5>
                <p className="card-text">
                  "Money Manager has completely changed the way I handle my finances. Highly recommended!"
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 shadow-sm p-4">
                <img
                  src="https://randomuser.me/api/portraits/men/32.jpg"
                  className="rounded-circle mb-3"
                  alt="User 2"
                  style={{ width: '80px', height: '80px' }}
                />
                <h5 className="card-title">Rohit Verma</h5>
                <p className="card-text">
                  "The budget planning feature is amazing! It helps me save more every month."
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 shadow-sm p-4">
                <img
                  src="https://randomuser.me/api/portraits/women/25.jpg"
                  className="rounded-circle mb-3"
                  alt="User 3"
                  style={{ width: '80px', height: '80px' }}
                />
                <h5 className="card-title">Anjali Singh</h5>
                <p className="card-text">
                  "Detailed reports and insights make my financial decisions so much easier!"
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-5 text-center">
        <div className="container">
          <h2 className="mb-4">Start managing your finances today!</h2>
          <p className="mb-4">
            Sign up now and take control of your money with ease, insight, and confidence.
          </p>
          <button className="btn btn-primary btn-lg">Get Started</button>
        </div>
      </section>
    </div>
  );
};

export default Home;
