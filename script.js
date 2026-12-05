// our menu items: [category, emoji, name, description]
var menuItems = [
  ["Cakes", "🎂", "Chocolate Truffle", "Rich ganache layers, our most ordered cake."],
  ["Cakes", "🍰", "Red Velvet", "Cream cheese frosting and a soft crumb."],
  ["Cakes", "🎂", "Custom Theme Cake", "Fondant or cream, made to your design."],
  ["Cakes", "💍", "Tiered Wedding Cake", "Two to five tiers with flowers and toppers."],
  ["Cookies", "🍪", "Choco Chip Cookies", "Crisp edges, chewy centre."],
  ["Cookies", "🍪", "Oat and Jaggery Cookies", "A little less sweet."],
  ["Cookies", "🎁", "Cookie Gift Box", "Assorted box for gifting."],
  ["Breads", "🍞", "Soft Milk Bread", "Baked fresh every morning."],
  ["Breads", "🥖", "Garlic Bread", "Buttery and herby, best served warm."],
  ["Breads", "🥐", "Butter Croissant", "Flaky layers, baked in small batches."],
  ["Pastries", "🧁", "Cupcakes", "Choose flavours and toppers for parties."],
  ["Pastries", "🥧", "Pastry Slices", "Pineapple, chocolate, black forest and more."],
  ["Pastries", "🍩", "Doughnuts", "Glazed and filled, by the box."],
  ["Savoury", "🥪", "Grilled Sandwiches", "Veg and paneer fillings, made to order."],
  ["Savoury", "🍕", "Pizza Bread and Puffs", "Good for tea-time and office snacks."],
  ["Savoury", "📦", "Office Snack Box", "Sandwich, puff and a sweet for each person."]
];

var categories = ["All", "Cakes", "Cookies", "Breads", "Pastries", "Savoury"];
var selectedCategory = "All";

var filterButtons = document.getElementById("filterButtons");
var menuGrid = document.getElementById("menuGrid");

// builds the filter buttons and the menu cards
function showMenu() {
  filterButtons.innerHTML = "";
  menuGrid.innerHTML = "";

  for (var i = 0; i < categories.length; i++) {
    var btn = document.createElement("button");
    btn.textContent = categories[i];
    if (categories[i] === selectedCategory) {
      btn.className = "active";
    }
    btn.addEventListener("click", function () {
      selectedCategory = this.textContent;
      showMenu();
    });
    filterButtons.appendChild(btn);
  }

  for (var j = 0; j < menuItems.length; j++) {
    var item = menuItems[j];
    if (selectedCategory === "All" || item[0] === selectedCategory) {
      menuGrid.innerHTML +=
        '<div class="menu-item">' +
        '<div class="emoji">' + item[1] + '</div>' +
        '<h3>' + item[2] + '</h3>' +
        '<p>' + item[3] + '</p>' +
        '</div>';
    }
  }
}

showMenu();

// show open or closed depending on the time (bakery is open 9am to 9pm)
function checkOpenStatus() {
  var now = new Date();
  var hour = now.getHours();
  var status = document.getElementById("openStatus");

  if (hour >= 9 && hour < 21) {
    status.textContent = "Open now, until 9 pm";
  } else {
    status.textContent = "Closed now, opens at 9 am";
  }
}

checkOpenStatus();

// order form: put the details in a whatsapp message
var orderForm = document.getElementById("orderForm");

orderForm.addEventListener("submit", function (event) {
  event.preventDefault();

  var name = document.getElementById("name").value;
  var phone = document.getElementById("phone").value;
  var orderType = document.getElementById("orderType").value;
  var date = document.getElementById("date").value;
  var flavour = document.getElementById("flavour").value;
  var size = document.getElementById("size").value;
  var egg = document.getElementById("egg").value;
  var notes = document.getElementById("notes").value;

  if (size === "") {
    size = "not sure";
  }
  if (notes === "") {
    notes = "none";
  }

  var message = "Hi Bakes and Cakes, I would like to order.\n" +
    "Name: " + name + "\n" +
    "Phone: " + phone + "\n" +
    "Order: " + orderType + "\n" +
    "Date: " + date + "\n" +
    "Flavour: " + flavour + "\n" +
    "Size: " + size + "\n" +
    "Egg: " + egg + "\n" +
    "Notes: " + notes;

  var url = "https://wa.me/919205081441?text=" + encodeURIComponent(message);
  window.open(url, "_blank");

  document.getElementById("formMessage").textContent =
    "Opening WhatsApp. Press send there to confirm your order.";
});

// don't allow dates in the past
var today = new Date().toISOString().split("T")[0];
document.getElementById("date").setAttribute("min", today);
