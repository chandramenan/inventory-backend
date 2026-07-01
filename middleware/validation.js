module.exports = (req, res, next) => {

    const { name, category, quantity, price } = req.body;

    if (
        !name ||
        !category ||
        quantity === undefined ||
        price === undefined
    ) {
        return res.status(400).json({
            success: false,
            message: "All fields are required"
        });
    }

    if (quantity < 0 || price < 0) {
        return res.status(400).json({
            success: false,
            message: "Quantity and Price cannot be negative"
        });
    }

    next();
};