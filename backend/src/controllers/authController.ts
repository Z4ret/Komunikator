
import { Request, Response } from "express";
import bcrypt from "bcrypt";
import pool from "../db/database";

export const register = async (req: Request, res: Response) => {
  try {
    const { username, email, password } = req.body;

    // Sprawdzenie wymaganych danych
    if (!username || !email || !password) {
      return res.status(400).json({
        message: "Wszystkie pola są wymagane."
      });
    }

    // Sprawdzenie, czy użytkownik już istnieje
    const existingUser = await pool.query(
      "SELECT id FROM users WHERE email = $1",
      [email]
    );

    if (existingUser.rows.length > 0) {
      return res.status(409).json({
        message: "Użytkownik z tym adresem email już istnieje."
      });
    }

    // Hashowanie hasła
    const passwordHash = await bcrypt.hash(password, 12);

    // Zapis użytkownika w bazie
    const result = await pool.query(
      `INSERT INTO users (username, email, password_hash)
       VALUES ($1, $2, $3)
       RETURNING id, username, email, created_at`,
      [username, email, passwordHash]
    );

    return res.status(201).json({
      message: "Konto zostało utworzone.",
      user: result.rows[0]
    });

  } catch (error) {
    console.error("Błąd rejestracji:", error);

    return res.status(500).json({
      message: "Wystąpił błąd serwera."
    });
  }
};
