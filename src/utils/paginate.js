export const paginate = (model, query={}, options={}) => {
    return async (req, res, next) => {
        try {
            const page = parseInt(req.query.page) || 1;
            const limit = parseInt(req.query.limit) || 10;
            const skip = (page - 1) * limit;

            const total = await model.countDocuments(query);

            const results = await model.find(query, null, options).skip(skip).limit(limit);

            res.paginatedResults = {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
                results
            };

            next();
        } catch (error) {
            console.error('Error in pagination middleware:', error);
            res.status(500).json({ message: 'Server error' });
        }
    };
};