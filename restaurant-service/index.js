const express = require("express");
const app = express();
app.use(express.json());

const restaurants = [
  { id: 1, name: "Pizza Palace", rating: 4.5 },
  { id: 2, name: "Biryani Hub", rating: 4.7 }
];

const menus = {
  1: [
    { name: "Margherita Pizza", price: 249 },
    { name: "Farmhouse Pizza", price: 299 }
  ],
  2: [
    { name: "Chicken Biryani", price: 299 },
    { name: "Mutton Biryani", price: 399 }
  ]
};

app.get("/restaurants", (req, res) => {
  res.json(restaurants);
});

app.get("/restaurants/:id/menu", (req, res) => {
  res.json(menus[req.params.id] || []);
});

app.listen(6000, () =>
  console.log("Restaurant Service running on 6000")
);
