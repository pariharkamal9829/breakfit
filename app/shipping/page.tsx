export default function ShippingPage() {
  return (
    <div className="container py-12 max-w-4xl">
      <h1 className="text-4xl font-bold mb-8 font-syne">Shipping Policy</h1>
      <div className="prose prose-lg max-w-none space-y-6">
        <p className="text-muted-foreground">
          <strong>Last Updated:</strong> {new Date().toLocaleDateString("en-IN")}
        </p>

        <section>
          <h2 className="text-2xl font-semibold mt-8 mb-4">1. Shipping Coverage</h2>
          <p>
            We currently ship to all serviceable pin codes across India via trusted courier
            partners through Shiprocket logistics.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mt-8 mb-4">2. Shipping Charges</h2>
          <table className="w-full border-collapse border border-gray-300">
            <thead>
              <tr className="bg-muted">
                <th className="border border-gray-300 p-3 text-left">Order Value</th>
                <th className="border border-gray-300 p-3 text-left">Shipping Charge</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 p-3">Below ₹500</td>
                <td className="border border-gray-300 p-3">₹50</td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-3">₹500 and above</td>
                <td className="border border-gray-300 p-3 font-semibold text-primary">FREE</td>
              </tr>
            </tbody>
          </table>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mt-8 mb-4">3. Processing Time</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Orders are processed within <strong>1-2 business days</strong></li>
            <li>Orders placed on weekends/holidays are processed on the next business day</li>
            <li>You'll receive a shipping confirmation email with tracking number</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mt-8 mb-4">4. Delivery Time</h2>
          <table className="w-full border-collapse border border-gray-300">
            <thead>
              <tr className="bg-muted">
                <th className="border border-gray-300 p-3 text-left">Location</th>
                <th className="border border-gray-300 p-3 text-left">Estimated Delivery</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 p-3">Metro cities</td>
                <td className="border border-gray-300 p-3">3-5 business days</td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-3">Other cities</td>
                <td className="border border-gray-300 p-3">5-7 business days</td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-3">Remote areas</td>
                <td className="border border-gray-300 p-3">7-10 business days</td>
              </tr>
            </tbody>
          </table>
          <p className="mt-4 text-sm text-muted-foreground">
            * Delivery times are estimates and may vary due to courier delays or unforeseen circumstances.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mt-8 mb-4">5. Order Tracking</h2>
          <p>
            Once your order ships, you'll receive:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Email with AWB tracking number</li>
            <li>SMS updates at key milestones</li>
            <li>Real-time tracking via our <a href="/track-order" className="text-primary underline">Track Order</a> page</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mt-8 mb-4">6. Delivery Issues</h2>
          <p><strong>What to do if you face delivery problems:</strong></p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Incorrect address:</strong> Contact us immediately to update (if not shipped)</li>
            <li><strong>Delayed delivery:</strong> Check tracking; contact us if beyond estimated time</li>
            <li><strong>Damaged package:</strong> Do not accept delivery; contact us with photos</li>
            <li><strong>Missing items:</strong> Report within 24 hours of delivery</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mt-8 mb-4">7. Undelivered Orders</h2>
          <p>
            If the courier cannot deliver after 3 attempts, the order will be returned to us.
            Refund will be processed minus shipping charges (if applicable).
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mt-8 mb-4">8. International Shipping</h2>
          <p>
            We currently do not ship outside India. International shipping may be available
            in the future — stay tuned!
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mt-8 mb-4">9. Contact</h2>
          <p>For shipping-related queries:</p>
          <ul className="list-none space-y-1">
            <li><strong>Email:</strong> shipping@breakfit.in</li>
            <li><strong>WhatsApp:</strong> +91 98874 94512</li>
            <li><strong>Hours:</strong> Mon-Sat, 10 AM - 7 PM IST</li>
          </ul>
        </section>
      </div>
    </div>
  )
}
