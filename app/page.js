import Link from "next/link";
import ProductGrid from "../components/product-grid";

export default function HomePage() {
  return (
    <main>
      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow">THE AFNAN SHOP</div>
          <h1>Smart shopping.<br />Starts here.</h1>
          <p>
            Discover everyday essentials and fresh favourites, all in one
            place. Find something you love today.
          </p>
          <Link className="primary" href="/shop">EXPLORE THE SHOP</Link>
        </div>
        <div className="hero-art">
          <img src="/layout.images.jpg" alt="A selection of everyday finds" />
          <div className="hero-tag">SHOP NOW</div>
        </div>
      </section>

      <section className="perks" aria-label="Why shop with us">
        <div className="perk">✦ Carefully picked<span>Products worth discovering</span></div>
        <div className="perk">↗ Easy shopping<span>A simple, smooth experience</span></div>
        <div className="perk">♡ Customer first<span>Here to make shopping easier</span></div>
      </section>

      <section className="section">
        <div className="section-head section-head-row">
          <div>
            <h2>Shop the collection</h2>
            <p>Explore a few of our popular picks.</p>
          </div>
          <Link className="text-link" href="/shop">View all products →</Link>
        </div>
        <ProductGrid featured />
      </section>

      <section className="banner">
        <div>
          <h2>A little something for everyone.</h2>
          <p>New finds, everyday essentials and more.</p>
        </div>
        <Link className="primary" href="/shop">SHOP NOW</Link>
      </section>
    </main>
  );
}
