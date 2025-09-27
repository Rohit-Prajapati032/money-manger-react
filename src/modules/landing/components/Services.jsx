
const Services = () => {
  return (
    <div className="mt-5">

      {/* Hero Section */}
      <section className="bg-info text-white py-5 mt-5">
        <div className="container text-center mt-5">
          <h1 className="display-4 fw-bold">Our Services</h1>
          <p className="lead mt-3">
            Explore the features and services our Money Manager App provides to simplify your financial life.
          </p>
        </div>
      </section>

      {/* Main Services Section */}
      <section className="py-5">
        <div className="container">
          <div className="row g-4 text-center">
            <div className="col-md-4">
              <div className="card h-100 shadow-sm p-4">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/2331/2331947.png"
                  alt="Expense Tracking"
                  className="mb-3"
                  style={{ width: '60px', height: '60px' }}
                />
                <h5 className="card-title mb-2">Expense Tracking</h5>
                <p className="card-text">
                  Monitor your daily expenses easily and identify areas to save more money.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 shadow-sm p-4">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/2942/2942989.png"
                  alt="Budget Planning"
                  className="mb-3"
                  style={{ width: '60px', height: '60px' }}
                />
                <h5 className="card-title mb-2">Budget Planning</h5>
                <p className="card-text">
                  Plan your monthly budgets and get insights to maximize your savings.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 shadow-sm p-4">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                  alt="Reports & Analytics"
                  className="mb-3"
                  style={{ width: '60px', height: '60px' }}
                />
                <h5 className="card-title mb-2">Reports & Analytics</h5>
                <p className="card-text">
                  Access detailed reports and analytics to make smarter financial decisions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Services Section */}
      <section className="py-5 bg-light">
        <div className="container text-center">
          <h2 className="mb-5">Additional Services</h2>
          <div className="row g-4">
            <div className="col-md-6">
              <div className="d-flex align-items-start p-3 border rounded shadow-sm">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/833/833524.png"
                  alt="Financial Goals"
                  className="me-3"
                  style={{ width: '50px', height: '50px' }}
                />
                <div>
                  <h5>Financial Goal Setting</h5>
                  <p>
                    Set and track your short-term and long-term financial goals effortlessly.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="d-flex align-items-start p-3 border rounded shadow-sm">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/1170/1170576.png"
                  alt="Notifications"
                  className="me-3"
                  style={{ width: '50px', height: '50px' }}
                />
                <div>
                  <h5>Payment Reminders</h5>
                  <p>
                    Never miss a bill or payment with timely reminders and notifications.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="d-flex align-items-start p-3 border rounded shadow-sm">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/3135/3135800.png"
                  alt="Multi-platform Access"
                  className="me-3"
                  style={{ width: '50px', height: '50px' }}
                />
                <div>
                  <h5>Multi-platform Access</h5>
                  <p>
                    Access your account securely from mobile, tablet, or desktop anytime, anywhere.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="d-flex align-items-start p-3 border rounded shadow-sm">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/3135/3135798.png"
                  alt="Insights & Alerts"
                  className="me-3"
                  style={{ width: '50px', height: '50px' }}
                />
                <div>
                  <h5>Insights & Alerts</h5>
                  <p>
                    Receive actionable insights and alerts to optimize your spending and saving.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-5 text-center">
        <div className="container">
          <h2 className="mb-4">Take Control of Your Finances Today!</h2>
          <p className="mb-4">
            Start using Money Manager and experience a smarter way to manage your money.
          </p>
          <button className="btn btn-info btn-lg text-white">Get Started</button>
        </div>
      </section>
    </div>
  );
};

export default Services;
