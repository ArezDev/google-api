export default function Privacy() {
  return (
    <main style={{ fontFamily: "sans-serif", padding: "2rem" }}>
      <h1>Privacy Policy</h1>
      <p>Last updated: August 2025</p>

      <p>
        This application uses Google's Gmail API to access your Gmail account 
        only with your consent.
      </p>

      <h2>Data Access</h2>
      <p>
        We only access the Gmail data necessary to provide features such as 
        OTP verification. No data is shared with third parties.
      </p>

      <h2>Revoking Access</h2>
      <p>
        You can revoke access anytime from your{" "}
        <a href="https://myaccount.google.com/permissions">
          Google Account Permissions
        </a>.
      </p>

      <h2>Contact</h2>
      <p>Email: arezzdev@gmail.com</p>
    </main>
  )
}
