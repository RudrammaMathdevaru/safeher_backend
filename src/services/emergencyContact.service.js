/**
 * File: src/services/emergencyContact.service.js
 * Updated: 2026-03-25
 *
 * Purpose:
 * - All business logic for emergency contact operations
 *
 * Changes:
 * - Added email field to formatContact so it flows through to
 *   the API response and reaches SOSModal correctly
 *
 * Connected Modules:
 * - Called by emergencyContact.controller.js
 * - Calls emergencyContact.model.js
 *
 * Dependencies:
 * - appError: Centralized error class
 */

import * as contactModel from '../models/emergencyContact.model.js';
import AppError from '../utils/appError.js';

const MAX_CONTACTS = 10;

export const getAllContacts = async (userId) => {
  const contacts = await contactModel.findAllByUserId(userId);
  return contacts.map(formatContact);
};

export const createContact = async (userId, data) => {
  const count = await contactModel.countByUserId(userId);
  if (count >= MAX_CONTACTS) {
    throw new AppError(
      `You can only have up to ${MAX_CONTACTS} emergency contacts`,
      400
    );
  }
  const contact = await contactModel.createContact(userId, data);
  return formatContact(contact);
};

export const updateContact = async (id, userId, data) => {
  const existing = await contactModel.findByIdAndUserId(id, userId);
  if (!existing) {
    throw new AppError('Contact not found', 404);
  }
  const updated = await contactModel.updateContact(id, userId, data);
  return formatContact(updated);
};

export const deleteContact = async (id, userId) => {
  const existing = await contactModel.findByIdAndUserId(id, userId);
  if (!existing) {
    throw new AppError('Contact not found', 404);
  }
  const deleted = await contactModel.deleteContact(id, userId);
  if (!deleted) {
    throw new AppError('Failed to delete contact', 500);
  }
};

const formatContact = (contact) => {
  return {
    id: contact.id,
    userId: contact.user_id,
    name: contact.name,
    relationship: contact.relationship,
    phone: contact.phone,
    email: contact.email || '', // now included — was missing before
    createdAt: contact.created_at,
  };
};
