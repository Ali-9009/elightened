import CartPageClient from "./CartPageClient";

export const metadata = {
  title: "Shopping Cart",
  description:
    "Review your selected research compounds and manage product quantities before checkout at Elightened.",
};

export default function CartPage() {
  return <CartPageClient />;
}
