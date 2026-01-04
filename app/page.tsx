export default function Home() {
  return (
    <main className="min-h-screen p-8">
      <h1 className="text-4xl font-bold mb-4">motorshop</h1>
      <p className="text-lg text-gray-600">a shopee-style e-commerce web app for buying and selling motorcycles and parts, with authentication, cart, payments, and admin controls.</p>
      <div className="mt-8">
        <h2 className="text-2xl font-semibold mb-4">Features</h2>
        <ul className="list-disc list-inside space-y-2">
          <li>admin dashboard</li>
          <li>authentication</li>
          <li>categories and filters</li>
          <li>checkout</li>
          <li>order history</li>
          <li>product catalog</li>
          <li>responsive design</li>
          <li>search</li>
          <li>shopping cart</li>
          <li>stripe payment integration</li>
          <li>user accounts</li>
        </ul>
      </div>
    </main>
  )
}
