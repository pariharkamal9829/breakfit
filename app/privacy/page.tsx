export default function PrivacyPage() {
  return (
    <div className="container py-12 max-w-4xl">
      <h1 className="text-4xl font-bold mb-8 font-syne">Privacy Policy</h1>
      <div className="prose prose-lg max-w-none space-y-6">
        <p className="text-muted-foreground">
          <strong>Last Updated:</strong> {new Date().toLocaleDateString("en-IN")}
        </p>

        <section>
          <h2 className="text-2xl font-semibold mt-8 mb-4">1. Information We Collect</h2>
          <p>
            We collect information you provide directly to us, including:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Name, email address, phone number</li>
            <li>Shipping and billing address</li>
            <li>Payment information (processed securely via Razorpay)</li>
            <li>Order history and preferences</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mt-8 mb-4">2. How We Use Your Information</h2>
          <p>We use the information we collect to:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Process and fulfill your orders</li>
            <li>Send order confirmations and shipping updates</li>
            <li>Respond to customer service requests</li>
            <li>Improve our products and services</li>
            <li>Comply with legal obligations</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mt-8 mb-4">3. Information Sharing</h2>
          <p>
            We share your information only with:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Payment processors:</strong> Razorpay (for secure payment processing)</li>
            <li><strong>Shipping partners:</strong> Shiprocket and courier services (for order delivery)</li>
            <li><strong>Legal compliance:</strong> When required by law or to protect our rights</li>
          </ul>
          <p className="mt-4">
            We <strong>never</strong> sell your personal information to third parties.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mt-8 mb-4">4. Data Security</h2>
          <p>
            We implement appropriate technical and organizational measures to protect your data,
            including encryption, secure servers, and regular security audits.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mt-8 mb-4">5. Your Rights</h2>
          <p>Under Indian data protection laws, you have the right to:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Access your personal data</li>
            <li>Correct inaccurate data</li>
            <li>Request deletion of your data</li>
            <li>Opt-out of marketing communications</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mt-8 mb-4">6. Cookies</h2>
          <p>
            We use essential cookies to maintain your session and improve site functionality.
            No tracking or advertising cookies are used.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mt-8 mb-4">7. Contact Us</h2>
          <p>
            For privacy-related questions or to exercise your rights, contact us:
          </p>
          <ul className="list-none space-y-1">
            <li><strong>Email:</strong> privacy@breakfit.in</li>
            <li><strong>WhatsApp:</strong> +91 98874 94512</li>
          </ul>
        </section>
      </div>
    </div>
  )
}
