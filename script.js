function Card(title, price, features) {
  const card = document.createElement("div");
  card.className = "pricing";

  const h2 = document.createElement("h2");
  h2.className = "title";
  h2.textContent = title;

  const p = document.createElement("p");
  p.className = "price";
  p.textContent = price;

  const ul = document.createElement("ul");
  ul.className = "features";
  features.forEach((feature) => {
    const li = document.createElement("li");
    li.textContent = feature;
    ul.appendChild(li);
  });

  const btn = document.createElement("button");
  btn.className = "btn";
  btn.textContent = "Start Trial";
  btn.addEventListener("click", () => alert(`You selected: ${title}`));

  card.append(h2, p, ul, btn);
  return card;
}

// Example usage:
const container = document.getElementById("pricing-container");
const basicPlan = Card("Basic Plan", "$9.99 /month", [
  "1 GB Storage",
  "Basic Support",
  "All Core Features",
]);
container.appendChild(basicPlan);
