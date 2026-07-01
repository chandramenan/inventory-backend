const inventory = require("../model/inventoryData");

// Add Item
const addItem = (req, res, next) => {
    try {
        const { name, category, quantity, price } = req.body;

        const newItem = {
            id: inventory.length + 1,
            name,
            category,
            quantity,
            price
        };

        inventory.push(newItem);

        res.status(201).json({
            success: true,
            message: "Item added successfully",
            data: newItem
        });

    } catch (error) {
        next(error);
    }
};

// Get All Items (Search + Filter)
const getAllItems = (req, res, next) => {
    try {

        let result = [...inventory];

        const { category, quantity, search } = req.query;

        // Filter by category
        if (category) {
            result = result.filter(item =>
                item.category.toLowerCase() === category.toLowerCase()
            );
        }

        // Filter by quantity
        if (quantity) {
            result = result.filter(item =>
                item.quantity == quantity
            );
        }

        // Search by item name
        if (search) {
            result = result.filter(item =>
                item.name.toLowerCase().includes(search.toLowerCase())
            );
        }

        res.status(200).json({
            success: true,
            count: result.length,
            data: result
        });

    } catch (error) {
        next(error);
    }
};

// Get Single Item
const getItemById = (req, res, next) => {

    try {

        const id = Number(req.params.id);

        const item = inventory.find(item => item.id === id);

        if (!item) {
            return res.status(404).json({
                success: false,
                message: "Item not found"
            });
        }

        res.status(200).json({
            success: true,
            data: item
        });

    } catch (error) {
        next(error);
    }

};

// Update Item
const updateItem = (req, res, next) => {

    try {

        const id = Number(req.params.id);

        const index = inventory.findIndex(item => item.id === id);

        if (index === -1) {
            return res.status(404).json({
                success: false,
                message: "Item not found"
            });
        }

        inventory[index] = {
            ...inventory[index],
            ...req.body
        };

        res.status(200).json({
            success: true,
            message: "Item updated successfully",
            data: inventory[index]
        });

    } catch (error) {
        next(error);
    }

};

// Delete Item
const deleteItem = (req, res, next) => {

    try {

        const id = Number(req.params.id);

        const index = inventory.findIndex(item => item.id === id);

        if (index === -1) {
            return res.status(404).json({
                success: false,
                message: "Item not found"
            });
        }

        const deletedItem = inventory.splice(index, 1);

        res.status(200).json({
            success: true,
            message: "Item deleted successfully",
            data: deletedItem[0]
        });

    } catch (error) {
        next(error);
    }

};

module.exports = {
    addItem,
    getAllItems,
    getItemById,
    updateItem,
    deleteItem
};