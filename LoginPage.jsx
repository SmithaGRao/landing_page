import "./LoginPage.css";

export default function LoginPage({ goToHome }) {
  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Welcome Back</h2>
        <p>Login to your account</p>

        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Password" />

        <button className="login-btn">Login</button>

        <p className="back-link" onClick={goToHome}>
          ← Back to Home
        </p>
      </div>
    </div>
  );
}
