import "./App.css";
import Shop from "./Shop";

function App() {
  return (
    <main id="main-content">
      <section id="home" className="hero">
        <div className="hero-content">
          <p className="hero-tag">YOUR PERFECT SETUP STARTS HERE</p>
          <h2 className="hero-title">
            Build. Buy. <br /> Game. <span>Repeat.</span>
          </h2>
          <p className="hero-desc">
            Top quality PC parts, powerful laptops and cool gadgets, everything
            you need in one place.
          </p>
          <div className="hero-buttons">
            <a className="btn secondary" href="#shop">
              SHOP NOW
            </a>
            <a className="btn secondary" href="#contact">
              BUILD YOUR PC
            </a>
          </div>
        </div>
        <div className="hero-image">
          <img
            src="https://backend.pcd.com.sa/uploads/Gemini_Generated_Image_uvkmcsuvkmcsuvkm_a945361b97.jpeg"
            alt="pc"
          />
        </div>
      </section>

      <Shop />

      <section id="about" className="promo">
        <div className="promo-content">
          <p>ABOUT PC BUDDY</p>
          <h2>Build your dream setup with confidence</h2>
          <p>
            We help gamers and creators find the right components, bundles, and
            support for every budget.
          </p>
        </div>
        <div className="promo-image"></div>
      </section>

      <section id="services" className="categories">
        <p className="section-tag">OUR SERVICES</p>
        <h2 className="section-title">What we offer</h2>
        <div className="category-grid">
          <div className="category-card">
            <h3>Custom Builds</h3>
            <p>Tailored PC setups optimized for performance and value.</p>
          </div>
          <div className="category-card">
            <h3>Fast Shipping</h3>
            <p>Reliable delivery so your hardware arrives when you need it.</p>
          </div>
          <div className="category-card">
            <h3>Support</h3>
            <p>Expert help with setup, upgrades, and troubleshooting.</p>
          </div>
        </div>
      </section>

      <section id="contact" className="categories">
        <p className="section-tag">GET IN TOUCH</p>
        <h2 className="section-title">Ready to start shopping?</h2>
        <p>
          Contact our team to build your perfect PC or learn about the latest
          deals.
        </p>
      </section>
    </main>
  );
}

export default App;