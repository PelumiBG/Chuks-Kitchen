import {body} from 'express-validator';

export const validateOrder = [
    body('userId')
        .notEmpty().withMessage('User ID is required')
        .isMongoId().withMessage('Invalid User ID format'),
    body('items')
        .isArray({ min: 1 }).withMessage('Items must be an array with at least one item'),
    body('items.*.name')
        .notEmpty().withMessage('Item name is required'),
    body('items.*.quantity')
        .isInt({ min: 1 }).withMessage('Item quantity must be an integer greater than 0'),
    body('items.*.price')
        .isNumeric().withMessage('Item price must be a number'),
    body('totalPrice')
        .isNumeric().withMessage('Total price must be a number')
]