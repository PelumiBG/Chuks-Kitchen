import {body} from 'express-validator';

export const validateFood = [
    body('name')
        .notEmpty().withMessage('Name is required'),
    body('price')
        .isNumeric().withMessage('Price must be a number'),
    body('category')
        .notEmpty().withMessage('Category is required'),
    body('isAvailable')
        .isBoolean().withMessage('isAvailable must be a boolean')
];