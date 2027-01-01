import "../style.css";
import { StoreProvider } from "../components/store-context";
import StoreShell from "../components/store-shell";

export const metadata = {
  title: "Karachi Mart",
  description: "Everyday essentials and fresh favourites, all in one place.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <StoreProvider>
          <StoreShell>{children}</StoreShell>
        </StoreProvider>
      </body>
    </html>
  );
}
