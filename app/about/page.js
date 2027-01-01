import Link from "next/link";

export const metadata = {
  title: "Why Us | Karachi Mart",
  description: "Learn what makes shopping with Karachi Mart simple and enjoyable.",
};

const values = [
  {
    icon: "✦",
    title: "Carefully picked",
    description: "A thoughtful collection of everyday essentials and fresh finds.",
  },
  {
    icon: "↗",
    title: "Easy shopping",
    description: "Browse, add to your cart, and check out with a straightforward experience.",
  },
  {
    icon: "♡",
    title: "Customer first",
    description: "Your details and delivery information stay close at hand in your profile.",
  },
];

export default function AboutPage() {
  return (
    <main className="page-main">
      <section className="about-hero">
        <div className="eyebrow">A BETTER WAY TO FIND THE EVERYDAY</div>
        <h1>Shopping should feel simple.</h1>
        <p>
          Karachi Mart brings useful finds and everyday favourites together in one
          welcoming place. Browse at your own pace and find something just
          right for you.
        </p>
        <Link className="primary" href="/shop">EXPLORE THE SHOP</Link>
      </section>
      <section className="section about-values">
        <div className="section-head">
          <h2>Why shop with us?</h2>
          <p>Little things that make a better shopping experience.</p>
        </div>
        <div className="value-grid">
          {values.map((value) => (
            <article className="value-card" key={value.title}>
              <span className="value-icon" aria-hidden="true">{value.icon}</span>
              <h3>{value.title}</h3>
              <p>{value.description}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="banner">
        <div>
          <h2>Ready to find something you love?</h2>
          <p>Browse our collection of everyday favourites.</p>
        </div>
        <Link className="primary" href="/shop">SHOP NOW</Link>
      </section>
    </main>
  );
}
