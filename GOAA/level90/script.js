let total = 0;

function addToCart(productName, price) {
  const list = document.getElementById("cart-list");
  const item = document.createElement("li");
  item.textContent = `${productName} - ${price}₾`;
  list.appendChild(item);

  total += price;
  document.getElementById("total").textContent = `სულ: ${total}₾`;
}
