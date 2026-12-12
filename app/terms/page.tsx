export default function TermsPage() {
  return (
    <div className="container py-12 max-w-4xl">
      <h1 className="text-4xl font-bold mb-8 font-syne">Terms & Conditions</h1>
      <div className="prose prose-lg max-w-none space-y-6">
        <p className="text-muted-foreground">
          <strong>Last Updated:</strong> {new Date().toLocaleDateString("en-IN")}
        </p>

        <section>
          <h2 className="text-2xl font-semibold mt-8 mb-4">1. Acceptance of Terms</h2>
          <p>
            By accessing and using BreakFit's website and services, you agree to be bound by
            these Terms & Conditions. If you do not agree, please do not use our services.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mt-8 mb-4">2. Products & Pricing</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>All prices are in Indian Rupees (₹) and inclusive of applicable taxes</li>
            <li>Product availability is subject to stock</li>
            <li>We reserve the right to modify prices without prior notice</li>
            <li>Product images are for representation; actual product may vary slightly</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mt-8 mb-4">3. Orders & Payment</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>All orders are subject to acceptance and availability</li>
            <li>Payment must be made in full before order processing</li>
            <li>We accept payments via Razorpay (UPI, cards, net banking, wallets)</li>
            <li>We reserve the right to cancel orders for any reason</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mt-8 mb-4">4. Shipping & Delivery</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>We ship to addresses within India only</li>
            <li>Delivery timelines are estimates and not guaranteed</li>
            <li>Free shipping on orders above ₹500</li>
            <li>Risk of loss passes to you upon delivery</li>
          </ul>
          <p className="mt-4">
            See our <a href="/shipping" className="text-primary underline">Shipping Policy</a> for details.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mt-8 mb-4">5. Returns & Refunds</h2>
          <p>
            We accept returns within 7 days of delivery for unopened, unused products in
            original packaging. See our <a href="/returns" className="text-primary underline">Return Policy</a>.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mt-8 mb-4">6. Product Quality</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>All products are handcrafted with natural ingredients</li>
            <li>Best before dates are mentioned on packaging</li>
            <li>Store products in cool, dry place as per instructions</li>
            <li>No preservatives — consume within recommended timeframe</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mt-8 mb-4">7. Limitation of Liability</h2>
          <p>
            BreakFit is not liable for any indirect, incidental, or consequential damages
            arising from use of our products or services, to the maximum extent permitted by law.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mt-8 mb-4">8. Governing Law</h2>
          <p>
            These terms are governed by the laws of India. Any disputes will be subject to
            the exclusive jurisdiction of courts in [Your City], India.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mt-8 mb-4">9. Contact</h2>
          <p>For questions about these terms:</p>
          <ul className="list-none space-y-1">
            <li><strong>Email:</strong> hello@breakfit.in</li>
            <li><strong>WhatsApp:</strong> +91 98874 94512</li>
          </ul>
        </section>
      </div>
    </div>
  )
}
