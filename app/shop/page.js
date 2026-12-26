import ProductGrid from "../../components/product-grid";

export const metadata = {
  title: "Shop | Zeno Mart",
  description: "Browse baby care, fashion, and electronics at Zeno Mart.",
};

export default function ShopPage() {
  return (
    <main className="page-main">
      <section className="section shop-page">
        <div className="section-head">
          <div className="eyebrow">FIND YOUR NEXT FAVOURITE</div>
          <h1>Shop the collection</h1>
          <p>Explore our everyday essentials and popular picks.</p>
        </div>
        <ProductGrid />
      </section>
    </main>
  );
}
