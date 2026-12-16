/* TechZone: cart counter, cart modal and toast */
(function () {
  "use strict";

  var cart = [];                     // [{name, price, qty}]
  var badge = document.getElementById("cartBadge");
  var list = document.getElementById("cartList");
  var totalEl = document.getElementById("cartTotal");
  var emptyMsg = document.getElementById("cartEmpty");
  var toastEl = document.getElementById("cartToast");
  var toast = bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 2500 });

  // Redraw the badge, the modal list and the total
  function render() {
    var count = 0, total = 0;
    list.innerHTML = "";
    cart.forEach(function (item) {
      count += item.qty;
      total += item.qty * item.price;
      var li = document.createElement("li");
      li.className = "list-group-item d-flex justify-content-between";
      var left = document.createElement("span");
      left.textContent = item.name + " \u00d7 " + item.qty;
      var right = document.createElement("span");
      right.textContent = "RM " + (item.qty * item.price).toFixed(2);
      li.appendChild(left);
      li.appendChild(right);
      list.appendChild(li);
    });
    badge.textContent = count;
    totalEl.textContent = total.toFixed(2);
    emptyMsg.classList.toggle("d-none", cart.length > 0);
  }

  // "Add to Cart" buttons
  document.querySelectorAll(".add-to-cart").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var name = btn.dataset.name;
      var price = parseFloat(btn.dataset.price);
      var found = cart.find(function (i) { return i.name === name; });
      if (found) { found.qty += 1; } else { cart.push({ name: name, price: price, qty: 1 }); }
      render();
      document.getElementById("toastText").textContent = name + " was added to your cart.";
      toast.show();
    });
  });

  document.getElementById("clearCart").addEventListener("click", function () {
    cart = [];
    render();
  });

  // Contact form validation
  var form = document.querySelector(".needs-validation");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var ok = form.checkValidity();
    form.classList.add("was-validated");
    document.getElementById("formOk").classList.toggle("d-none", !ok);
    if (ok) { form.reset(); form.classList.remove("was-validated"); }
  });

  render();
})();
