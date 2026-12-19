import { formatPrice } from "../utils/formatPrice";

// Local keyword-based fallback, used when the backend /chat endpoint is unavailable.
export function getLocalAnswer(userText, products) {
  const text = userText.toLowerCase();

  if (
    text.includes("delivery") ||
    text.includes("deliver") ||
    text.includes("shipping") ||
    text.includes("डेलिभरी")
  ) {
    return "We deliver across Nepal! Kathmandu Valley orders usually arrive within 1–2 business days. Other locations may take 3–5 business days. Delivery charges depend on your location.";
  }

  if (
    text.includes("payment") ||
    text.includes("pay") ||
    text.includes("esewa") ||
    text.includes("khalti") ||
    text.includes("भुक्तानी")
  ) {
    return "We support eSewa, Khalti, mobile banking and Cash on Delivery (COD) in eligible locations. You can choose your preferred method at checkout.";
  }

  if (
    text.includes("order") ||
    text.includes("track") ||
    text.includes("अर्डर")
  ) {
    return "You can track your order using your order ID. Our team can also help you check its status. Please share your order ID with us.";
  }

  if (
    text.includes("stock") ||
    text.includes("available") ||
    text.includes("availability") ||
    text.includes("छ")
  ) {
    const found = products.find((p) => text.includes(p.name.toLowerCase()));

    if (!found) {
      return "You can ask me about the availability of a specific product. Which product are you interested in?";
    }
    return found.stock > 0
      ? `${found.name} is currently in stock! We have ${found.stock} units available at ${formatPrice(found.price)}.`
      : `${found.name} is currently out of stock. Please check again later.`;
  }

  if (
    text.includes("price") ||
    text.includes("cost") ||
    text.includes("how much")
  ) {
    return (
      "Here are some of our popular products:\n" +
      products
        .filter((p) => p.stock > 0)
        .slice(0, 4)
        .map((p) => `${p.name}: ${formatPrice(p.price)}`)
        .join("\n")
    );
  }

  if (
    text.includes("hello") ||
    text.includes("hi") ||
    text.includes("namaste") ||
    text.includes("नमस्ते")
  ) {
    return "Namaste! I'm Sajilo AI. I can help you with product information, pricing, stock availability, delivery and payment options.";
  }

  return "I can help you with product details, current prices, stock availability, delivery information and payment methods. Could you tell me a little more about what you need?";
}
