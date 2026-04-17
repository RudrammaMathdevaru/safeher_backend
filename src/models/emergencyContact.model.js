/**
 * File: src/models/emergencyContact.model.js
 * Updated: 2026-03-25
 *
 * Purpose:
 * - All MySQL queries for emergency_contacts table
 * - Parameterized queries only — zero string concatenation
 * - Zero business logic — only raw data access
 *
 * Changes:
 * - Added email column to all SELECT, INSERT, UPDATE queries
 *   Email was missing — SOSModal was hardcoding email: '' for all
 *   saved contacts, causing sendSOSEmail to never be triggered
 *
 * Connected Modules:
 * - Used by emergencyContact.service.js
 * - Depends on config/db.js
 *
 * Dependencies:
 * - mysql2/promise: Via db pool
 */

import pool from '../config/db.js';

export const initializeEmergencyContactTable = async () => {
  const query = `
    CREATE TABLE IF NOT EXISTS emergency_contacts (
      id INT AUTO_INCREMENT PRIMARY KEY,
      user_id INT NOT NULL,
      name VARCHAR(100) NOT NULL,
      relationship VARCHAR(100) NOT NULL,
      phone VARCHAR(15) NOT NULL,
      email VARCHAR(255) DEFAULT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      INDEX idx_user_id (user_id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  `;
  try {
    await pool.execute(query);
    console.log('Emergency contacts table initialized');
  } catch (error) {
    console.error('Failed to initialize emergency contacts table:', error.message);
    throw error;
  }
};

export const findAllByUserId = async (userId) => {
  const query = `
    SELECT id, user_id, name, relationship, phone, email, created_at
    FROM emergency_contacts
    WHERE user_id = ?
    ORDER BY created_at DESC
  `;
  const [rows] = await pool.execute(query, [userId]);
  return rows;
};

export const findByIdAndUserId = async (id, userId) => {
  const query = `
    SELECT id, user_id, name, relationship, phone, email, created_at
    FROM emergency_contacts
    WHERE id = ? AND user_id = ?
    LIMIT 1
  `;
  const [rows] = await pool.execute(query, [id, userId]);
  return rows[0] || null;
};

export const createContact = async (userId, data) => {
  const { name, relationship, phone, email } = data;
  const query = `
    INSERT INTO emergency_contacts (user_id, name, relationship, phone, email)
    VALUES (?, ?, ?, ?, ?)
  `;
  const [result] = await pool.execute(query, [
    userId,
    name,
    relationship,
    phone,
    email || null,
  ]);
  return findByIdAndUserId(result.insertId, userId);
};

export const updateContact = async (id, userId, data) => {
  const { name, relationship, phone, email } = data;
  const query = `
    UPDATE emergency_contacts
    SET name = ?, relationship = ?, phone = ?, email = ?
    WHERE id = ? AND user_id = ?
  `;
  await pool.execute(query, [name, relationship, phone, email || null, id, userId]);
  return findByIdAndUserId(id, userId);
};

export const deleteContact = async (id, userId) => {
  const query = `
    DELETE FROM emergency_contacts
    WHERE id = ? AND user_id = ?
  `;
  const [result] = await pool.execute(query, [id, userId]);
  return result.affectedRows > 0;
};

export const countByUserId = async (userId) => {
  const query = `
    SELECT COUNT(*) as total
    FROM emergency_contacts
    WHERE user_id = ?
  `;
  const [rows] = await pool.execute(query, [userId]);
  return rows[0].total;
};