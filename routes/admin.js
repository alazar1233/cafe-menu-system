const express = require("express");
const router = express.Router();

const mysql = require("mysql2");
const multer = require("multer");
const fs = require("fs");
const cloudinary = require("../config/cloudinary");

// ===============================
// DATABASE
// ===============================

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

// ===============================
// TEMP FOLDER
// ===============================

if (!fs.existsSync("temp")) {
    fs.mkdirSync("temp");
}

// ===============================
// MULTER CONFIG
// ===============================

const upload = multer({
    dest: "temp/",
    limits: {
        fileSize: 5 * 1024 * 1024 // 5MB
    }
});

// ===============================
// ADMIN LOGIN
// ===============================

router.post("/login", (req, res) => {

    const { username, password } = req.body;

    const sql =
        "SELECT * FROM admin WHERE username=? AND password=?";

    db.query(sql, [username, password], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        if (result.length === 0) {
            return res.json({
                success: false,
                message: "Invalid username or password"
            });
        }

        res.json({
            success: true,
            message: "Login successful"
        });

    });

});

// ===============================
// GET ALL MENU ITEMS
// ===============================

router.get("/items", (req, res) => {

    const sql = `

    SELECT

    menu_items.*,

    categories.name AS category

    FROM menu_items

    JOIN categories

    ON menu_items.category_id = categories.id

    ORDER BY menu_items.id DESC

    `;

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(result);

    });

});

// ===============================
// GET CATEGORIES
// ===============================

router.get("/categories", (req, res) => {

    db.query(
        "SELECT * FROM categories ORDER BY name",
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json(result);

        }
    );

});
// ===============================
// ADD MENU ITEM
// ===============================

router.post(
    "/add",
    upload.single("image"),
    async (req, res) => {

        try {

            const {
                category_id,
                name,
                description,
                price
            } = req.body;

            let imageUrl = "";

            // Upload image if one was selected
            if (req.file) {

                const result = await cloudinary.uploader.upload(
    req.file.path,
    {
        folder:"cafe-menu",

        resource_type:"image",

        transformation:[
            {
                width:800,
                height:800,
                crop:"limit",
                quality:"auto",
                fetch_format:"auto"
            }
        ]
    }
);

                imageUrl = result.secure_url;

                // Delete temporary file
                fs.unlinkSync(req.file.path);

            }

            const sql = `

                INSERT INTO menu_items
                (
                    category_id,
                    name,
                    description,
                    price,
                    image_url
                )

                VALUES (?,?,?,?,?)

            `;

            db.query(
                sql,
                [
                    category_id,
                    name,
                    description,
                    price,
                    imageUrl
                ],
                (err) => {

                    if (err) {
                        return res.status(500).json(err);
                    }

                    res.json({
                        success: true,
                        message: "Menu item added successfully"
                    });

                }
            );

        }

        catch (error) {

            console.log(error);

            res.status(500).json({
                success: false,
                message: "Image upload failed"
            });

        }

    }
);
// ===============================
// UPDATE MENU ITEM
// ===============================

router.put(
    "/update/:id",
    upload.single("image"),
    async (req, res) => {

        try {

            const id = req.params.id;

            const {
                category_id,
                name,
                description,
                price,
                old_image
            } = req.body;

            let imageUrl = old_image || "";

            if (req.file) {

                const result = await cloudinary.uploader.upload(
    req.file.path,
    {
        folder: "cafe-menu",

        resource_type: "image",

        transformation: [
            {
                width: 800,
                height: 800,
                crop: "limit",
                quality: "auto",
                fetch_format: "auto"
            }
        ]
    }
);
                imageUrl = result.secure_url;

                fs.unlinkSync(req.file.path);

            }

            const sql = `

            UPDATE menu_items

            SET

            category_id=?,
            name=?,
            description=?,
            price=?,
            image_url=?

            WHERE id=?

            `;

            db.query(
                sql,
                [
                    category_id,
                    name,
                    description,
                    price,
                    imageUrl,
                    id
                ],
                (err) => {

                    if (err) {
                        return res.status(500).json(err);
                    }

                    res.json({
                        success: true,
                        message: "Menu item updated"
                    });

                }
            );

        }

        catch (error) {

            console.log(error);

            res.status(500).json({
                success: false,
                message: "Update failed"
            });

        }

    }
);

// ===============================
// DELETE MENU ITEM
// ===============================

router.delete("/delete/:id", (req, res) => {

    const id = req.params.id;

    db.query(
        "DELETE FROM menu_items WHERE id=?",
        [id],
        (err) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                success: true,
                message: "Menu item deleted"
            });

        }
    );

});

module.exports = router;