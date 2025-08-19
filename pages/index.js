export default function Home() {
  return (
    <main style={{ fontFamily: "sans-serif", padding: "2rem" }}>
      <h1>My Gmail App</h1>
      <p>
        This app connects with your Gmail account (with your permission) 
        to provide secure OTP verification and email features.
      </p>

      <h2>Features</h2>
      <ul>
        <li>Read Gmail messages (metadata only) to detect OTP codes</li>
        <li>Secure authentication using Google OAuth 2.0</li>
      </ul>

      <h2>Links</h2>
      <ul>
        <li><a href="/privacy">Privacy Policy</a></li>
        <li><a href="/terms">Terms of Service</a></li>
      </ul>

      <h2>Contact</h2>
      <p>Email: arezzdev@gmail.com</p>
    </main>
  )
}
