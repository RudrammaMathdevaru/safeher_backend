/**
 * File: src/validations/emergencyContact.validation.js
 * Updated: 2026-03-25
 *
 * Purpose:
 * - Validation rules for emergency contact endpoints
 *
 * Changes:
 * - Added optional email validation to create and update rules
 *   Email is not required but must be a valid format if provided
 *
 * Connected Modules:
 * - Used by emergencyContact.routes.js
 *
 * Dependencies:
 * - express-validator: Input validation and sanitization
 */

import { body, param } from 'express-validator';

export const createContactValidation = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ max: 100 })
    .withMessage('Name must be under 100 characters'),

  body('relationship')
    .trim()
    .notEmpty()
    .withMessage('Relationship is required')
    .isLength({ max: 100 })
    .withMessage('Relationship must be under 100 characters'),

  body('phone')
    .trim()
    .notEmpty()
    .withMessage('Phone number is required')
    .matches(/^\+?[\d\s\-\(\)]{7,15}$/)
    .withMessage('Please enter a valid phone number'),

  body('email')
    .optional({ checkFalsy: true })
    .trim()
    .isEmail()
    .withMessage('Please enter a valid email address')
    .normalizeEmail(),
];

export const updateContactValidation = [
  param('id').isInt({ gt: 0 }).withMessage('Invalid contact ID'),

  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ max: 100 })
    .withMessage('Name must be under 100 characters'),

  body('relationship')
    .trim()
    .notEmpty()
    .withMessage('Relationship is required')
    .isLength({ max: 100 })
    .withMessage('Relationship must be under 100 characters'),

  body('phone')
    .trim()
    .notEmpty()
    .withMessage('Phone number is required')
    .matches(/^\+?[\d\s\-\(\)]{7,15}$/)
    .withMessage('Please enter a valid phone number'),

  body('email')
    .optional({ checkFalsy: true })
    .trim()
    .isEmail()
    .withMessage('Please enter a valid email address')
    .normalizeEmail(),
];

export const deleteContactValidation = [
  param('id').isInt({ gt: 0 }).withMessage('Invalid contact ID'),
];
