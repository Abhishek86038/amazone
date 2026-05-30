export default function Footer() {
  return (
    <footer className="bg-amazon_blue-light text-white pt-10">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 px-6 pb-10">
        <div>
          <h3 className="font-bold mb-4">Get to Know Us</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>Careers</li>
            <li>Blog</li>
            <li>About Amazone</li>
            <li>Investor Relations</li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold mb-4">Make Money with Us</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>Sell products on Amazone</li>
            <li>Sell on Amazone Business</li>
            <li>Become an Affiliate</li>
            <li>Advertise Your Products</li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold mb-4">Amazone Payment Products</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>Amazone Business Card</li>
            <li>Shop with Points</li>
            <li>Reload Your Balance</li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold mb-4">Let Us Help You</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>Your Account</li>
            <li>Your Orders</li>
            <li>Shipping Rates & Policies</li>
            <li>Help</li>
          </ul>
        </div>
      </div>
      <div className="bg-amazon_blue py-6 text-center text-sm text-gray-400">
        <p>&copy; {new Date().getFullYear()}, Amazone.com, Inc. or its affiliates</p>
      </div>
    </footer>
  );
}
