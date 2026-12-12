export default function ReturnsPage() {
  return (
    <div className="container py-12 max-w-4xl">
      <h1 className="text-4xl font-bold mb-8 font-syne">Return & Refund Policy</h1>
      <div className="prose prose-lg max-w-none space-y-6">
        <p className="text-muted-foreground">
          <strong>Last Updated:</strong> {new Date().toLocaleDateString("en-IN")}
        </p>

        <section>
          <h2 className="text-2xl font-semibold mt-8 mb-4">1. Return Eligibility</h2>
          <p>
            We want you to love our products. If you're not satisfied, you can return items
            within <strong>7 days</strong> of delivery if:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Product is <strong>unopened and unused</strong></li>
            <li>Original packaging is intact with all labels</li>
            <li>Product is not damaged or tampered with</li>
            <li>Return request is raised within 7 days of delivery</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mt-8 mb-4">2. Non-Returnable Items</h2>
          <p>The following cannot be returned:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Opened or consumed products (food safety reasons)</li>
            <li>Products past their best before date</li>
            <li>Damaged packaging due to customer mishandling</li>
            <li>Products purchased during clearance sales (if mentioned)</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mt-8 mb-4">3. How to Initiate Return</h2>
          <ol className="list-decimal pl-6 space-y-2">
            <li>Contact us within 7 days of delivery via WhatsApp (+91 98874 94512) or email (returns@breakfit.in)</li>
            <li>Provide order ID, reason for return, and product photos</li>
            <li>Our team will review and approve eligible returns within 24-48 hours</li>
            <li>Once approved, ship the product back to our address (provided via email/WhatsApp)</li>
            <li>Use a trackable courier service and share the tracking details with us</li>
          </ol>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mt-8 mb-4">4. Quality Issues</h2>
          <p>
            If you receive a damaged, expired, or incorrect product:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Contact us immediately (within 24 hours of delivery)</li>
            <li>Share clear photos/videos of the issue</li>
            <li>We'll arrange free return pickup at no cost to you</li>
            <li>Replacement or full refund will be processed</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mt-8 mb-4">5. Refund Process</h2>
          <table className="w-full border-collapse border border-gray-300">
            <thead>
              <tr className="bg-muted">
                <th className="border border-gray-300 p-3 text-left">Step</th>
                <th className="border border-gray-300 p-3 text-left">Timeline</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 p-3">Return product received</td>
                <td className="border border-gray-300 p-3">2-5 business days</td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-3">Quality check & approval</td>
                <td className="border border-gray-300 p-3">1-2 business days</td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-3">Refund initiated</td>
                <td className="border border-gray-300 p-3">Same day after approval</td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-3">Amount credited to account</td>
                <td className="border border-gray-300 p-3">5-7 business days</td>
              </tr>
            </tbody>
          </table>
          <p className="mt-4">
            Refunds are processed to the original payment method (UPI/card/wallet used during purchase).
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mt-8 mb-4">6. Return Shipping Costs</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Quality issues:</strong> We cover all return shipping costs</li>
            <li><strong>Change of mind:</strong> Customer bears return shipping costs</li>
            <li><strong>Wrong address:</strong> Re-delivery charges apply if address was incorrect</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mt-8 mb-4">7. Exchanges</h2>
          <p>
            We currently do not offer direct exchanges. For a different product:
          </p>
          <ol className="list-decimal pl-6 space-y-2">
            <li>Return the original product (as per return policy)</li>
            <li>Place a new order for the desired product</li>
            <li>Refund from return will be processed separately</li>
          </ol>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mt-8 mb-4">8. Cancellations</h2>
          <p><strong>Before Shipment:</strong></p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Contact us immediately via WhatsApp/email</li>
            <li>If not shipped, order will be cancelled</li>
            <li>Full refund within 5-7 business days</li>
          </ul>
          <p className="mt-4"><strong>After Shipment:</strong></p>
          <ul className="list-disc pl-6 space-y-2">
            <li>You can refuse delivery and return the parcel</li>
            <li>Refund processed once we receive the returned product</li>
            <li>Shipping charges may be deducted</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mt-8 mb-4">9. Contact</h2>
          <p>For returns and refunds:</p>
          <ul className="list-none space-y-1">
            <li><strong>Email:</strong> returns@breakfit.in</li>
            <li><strong>WhatsApp:</strong> +91 98874 94512</li>
            <li><strong>Hours:</strong> Mon-Sat, 10 AM - 7 PM IST</li>
          </ul>
        </section>
      </div>
    </div>
  )
}
