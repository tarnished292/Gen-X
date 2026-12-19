// Keyword-based answers. Used when AI_PROVIDER=none or when the AI provider call fails.
const fmt = (n) => "Rs. " + n.toLocaleString("en-IN");

export function localAnswer(userText, products) {
  const text = userText.toLowerCase();
  const has = (...words) => words.some((w) => text.includes(w));

  if (has("delivery", "deliver", "shipping", "डेलिभरी")) {
    return "We deliver across Nepal! Kathmandu Valley orders usually arrive within 1–2 business days. Other locations may take 3–5 business days. Delivery is free on orders above NPR 5,000; otherwise the charge depends on your location.";
  }

  if (has("payment", "pay", "esewa", "khalti", "भुक्तानी")) {
    return "We support eSewa, Khalti, mobile banking and Cash on Delivery (COD) in eligible locations. You can choose your preferred method at checkout.";
  }

  if (has("order", "track", "अर्डर")) {
    return "You can track your order using your order ID. Please share your order ID with us and our team can help check its status.";
  }

  if (has("stock", "available", "availability", "छ")) {
    const found = products.find((p) => text.includes(p.name.toLowerCase()));
    if (!found) {
      return "You can ask me about the availability of a specific product. Which product are you interested in?";
    }
    return found.stock > 0
      ? `${found.name} is currently in stock! We have ${found.stock} units available at ${fmt(found.price)}.`
      : `${found.name} is currently out of stock. Please check again later.`;
  }

  if (has("price", "cost", "how much")) {
    return (
      "Here are some of our popular products:\n" +
      products
        .filter((p) => p.stock > 0)
        .slice(0, 4)
        .map((p) => `${p.name}: ${fmt(p.price)}`)
        .join("\n")
    );
  }

  if (has("hello", "hi", "namaste", "नमस्ते")) {
    return "Namaste! I'm Sajilo AI. I can help you with product information, pricing, stock availability, delivery and payment options.";
  }

  return "I can help you with product details, current prices, stock availability, delivery information and payment methods. Could you tell me a little more about what you need?";
}
