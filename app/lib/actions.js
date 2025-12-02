"use server"

import bcrypt from 'bcryptjs';
import connection from './database';
import { redirect } from 'next/navigation';

export async function storeUser(formData) {
    const email      = formData.get("email")
    const username   = formData.get("username")
    const rawPassword = formData.get("password")?.toString();
    const password   = bcrypt.hashSync(rawPassword, 10);
    const role       = "user"
    const pfp        = "/default-pfp.png"

    await connection.execute(
        "insert into users (email, username, password, role, pfp) values (?, ?, ?, ?, ?)",
        [email, username, password, role, pfp]
    );

    redirect('/login-page')
}

export async function getUserbyEmail(email) {
    const [users] = await connection.execute(
        "select * from users where email = ?",
        [email]
    );

    if (!users.length) {
        return null;
    }

    return users[0]
}