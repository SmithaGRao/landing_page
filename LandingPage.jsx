// import "./LandingPage.css";

// export default function LandingPage() {
//   return (
//     <div className="landing-container">
//       {/* NAVBAR */}
//       <nav className="navbar">
//         <div className="nav-left">
//           <div className="logo-icon">📈</div>
//           <span className="logo-text">Rapid Affiliates</span>
//         </div>

//         <ul className="nav-links">
//           <li>Products</li>
//           <li>Solutions</li>
//           <li>Integration</li>
//           <li>Pricing</li>
//           <li>Resources</li>
//         </ul>

//         <div className="nav-actions">
//           <button className="btn-outline">LOGIN</button>
//           <button className="btn-primary">START FREE TRIAL</button>
//         </div>
//       </nav>

//       {/* HERO SECTION */}
//       <section className="hero">
//         <div className="hero-left">
//           <h1>
//             <span className="highlight">Rapid Affiliates</span> – Your
//             <br />
//             budget friendly Path To
//             <br />
//             <strong>10X Growth</strong>
//           </h1>

//           <p>
//             Manage affiliates, track performance, and scale
//             <br />
//             growth in just a few clicks.
//           </p>

//           <button className="btn-white">
//             Start Your 14 Days Trial
//           </button>
//         </div>

//         {/* RIGHT SIDE IMAGES */}
//         <div className="hero-right">
//           <div className="image-circle large">
//             <img 
//               src="https://plus.unsplash.com/premium_photo-1661767467261-4a4bed92a507?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dGVhbXxlbnwwfHwwfHx8MA%3D%3D"
//               alt="Handshake" 
//             />
//           </div>

//           <div className="image-card">
//             <img
//               src="https://via.placeholder.com/300x200"
//               alt="Growth Chart"
//             />
//           </div>

//           <div className="image-circle small">
//             <img
//               src="rapid-affiliates\public\team.jpg"
//               alt="Team Working"
//             />
//           </div>
//         </div>
//       </section>

//       {/* STATS */}
//       <section className="stats">
//         <div className="stat-card">
//           <h3>100 k+</h3>
//           <p>Active affiliates</p>
//         </div>

//         <div className="stat-card">
//           <h3>40 k+</h3>
//           <p>Conversions</p>
//         </div>

//         <div className="stat-card">
//           <h3>30%</h3>
//           <p>Conversion rate</p>
//         </div>
//       </section>

//       {/* FLOATING MENU ICON */}
//       <div className="floating-menu">
//         ☰
//       </div>
//     </div>
//   );
// }


import "./LandingPage.css";

export default function LandingPage({ goToLogin }) {
  return (
    <div className="landing-container">

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="nav-left">
          <div className="logo-icon">📈</div>
          <span className="logo-text">Rapid Affiliates</span>
        </div>

        <ul className="nav-links">
          <li>Products</li>
          <li>Solutions</li>
          <li>Integration</li>
          <li>Pricing</li>
          <li>Resources</li>
        </ul>

        <div className="nav-actions">
          <button className="btn-outline" onClick={goToLogin}>
            LOGIN
          </button>
          <button className="btn-primary">
            START FREE TRIAL
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-left">
          <h1>
            <span className="highlight">Rapid Affiliates</span> – Your
            <br />
            budget friendly Path To
            <br />
            <strong>10X Growth</strong>
          </h1>

          <p>
            Manage affiliates, track performance, and scale
            <br />
            growth in just a few clicks.
          </p>

          <button className="btn-white">
            Start Your 14 Days Trial
          </button>
        </div>

        <div className="hero-right">
          <div className="image-circle large">
            <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c" alt="Team" />
          </div>

          <div className="image-card">
            <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71" alt="Growth" />
          </div>

          <div className="image-circle small">
            <img src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d" alt="Office" />
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="stats">
        <div className="stat-card">
          <h3>100k+</h3>
          <p>Active affiliates</p>
        </div>
        <div className="stat-card">
          <h3>40k+</h3>
          <p>Conversions</p>
        </div>
        <div className="stat-card">
          <h3>30%</h3>
          <p>Conversion rate</p>
        </div>
      </section>

      <div className="floating-menu">☰</div>
    </div>
  );
}

