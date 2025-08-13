const db = require("../db");


const createProduct = async (req, res) => {
  try {
    const {
      name,
      brand,
      model,
      category,
      image_url,
      buy_price,
      sell_price,
      quantity,
      description
    } = req.body;

    if (!name || !buy_price || !sell_price || !quantity) {
      return res.status(400).json({ error: "Required fields missing" });
    }

    const query = `
      INSERT INTO products 
        (name, brand, model, category, image_url, buy_price, sell_price, quantity, description)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const values = [
      name,
      brand,
      model,
      category,
      image_url,
      buy_price,
      sell_price,
      quantity,
      description
    ];

    db.query(query, values, (err, result) => {
      if (err) {
        console.error("Error inserting product:", err);
        return res.status(500).json({ error: "Database error" });
      }

      return res.status(201).json({ message: "Product created successfully", product_id: result.insertId });
    });

  } catch (err) {
    console.error("Server error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};

const getProducts = async (req, res) => {
  try {
    const query = `SELECT * FROM products ORDER BY created_at DESC`;

    db.query(query, (err, results) => {
      if (err) {
        console.error("Error fetching products:", err);
        return res.status(500).json({ error: "Database error" });
      }

      return res.status(200).json(results);
    });

  } catch (err) {
    console.error("Server error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};


const updateProduct = async (req, res) => {
  try {
    const { product_id } = req.params;
    const {
      name,
      brand,
      model,
      category,
      image_url,
      buy_price,
      sell_price,
      quantity,
      description
    } = req.body;

    if (!product_id) {
      return res.status(400).json({ error: "Product ID is required" });
    }

    const query = `
      UPDATE products SET
        name = ?, 
        brand = ?, 
        model = ?, 
        category = ?, 
        image_url = ?, 
        buy_price = ?, 
        sell_price = ?, 
        quantity = ?, 
        description = ?
      WHERE product_id = ?
    `;

    const values = [
      name,
      brand,
      model,
      category,
      image_url,
      buy_price,
      sell_price,
      quantity,
      description,
      product_id
    ];

    db.query(query, values, (err, result) => {
      if (err) {
        console.error("Error updating product:", err);
        return res.status(500).json({ error: "Database error" });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Product not found" });
      }

      return res.status(200).json({ message: "Product updated successfully" });
    });

  } catch (err) {
    console.error("Server error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const { product_id } = req.params;

    if (!product_id) {
      return res.status(400).json({ error: "Product ID is required" });
    }

    const query = `DELETE FROM products WHERE product_id = ?`;

    db.query(query, [product_id], (err, result) => {
      if (err) {
        console.error("Error deleting product:", err);
        return res.status(500).json({ error: "Database error" });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({ error: "Product not found" });
      }

      return res.status(200).json({ message: "Product deleted successfully" });
    });

  } catch (err) {
    console.error("Server error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};


module.exports = { createProduct, getProducts ,updateProduct,deleteProduct };
