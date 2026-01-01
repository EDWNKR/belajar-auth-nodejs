// controllers/authController.js
const db = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');
const { MailtrapTransport } = require("mailtrap");
const crypto = require('crypto'); // Bawaan Node.js untuk random string

// 1. REGISTER
exports.register = async (req, res) => {
    const { email, password } = req.body;

    try {
        // Cek apakah email sudah ada
        const [rows] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);
        if (rows.length > 0) {
            return res.status(400).json({ message: 'Email sudah terdaftar!' });
        }

        // Hash Password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Simpan ke Database
        await db.execute('INSERT INTO users (email, password) VALUES (?, ?)', [email, hashedPassword]);

        res.status(201).json({ message: 'Registrasi berhasil' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });
    }
};

// 2. LOGIN
exports.login = async (req, res) => {
    const { email, password } = req.body;

    try {
        const [users] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);
        
        if (users.length === 0) return res.status(404).json({ message: 'Email tidak ditemukan' });

        const user = users[0];

        // Cek Password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(401).json({ message: 'Password salah' });

        // Generate Token JWT
        const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '1h' });

        res.json({ message: 'Login berhasil', token });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });
    }
};

// 3. FORGOT PASSWORD (Kirim Email)
exports.forgotPassword = async (req, res) => {
    const { email } = req.body;

    try {
        const [users] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);
        if (users.length === 0) return res.status(404).json({ message: 'Email tidak ditemukan' });

        // Generate Token Reset (Random String)
        const resetToken = crypto.randomBytes(32).toString('hex');
        
        // Set Expiration (1 Jam dari sekarang)
        const tokenExpiration = new Date(Date.now() + 3600000); 

        // Simpan Token ke Database
        await db.execute(
            'UPDATE users SET reset_token = ?, reset_token_expiration = ? WHERE email = ?',
            [resetToken, tokenExpiration, email]
        );

        // Konfigurasi Mailtrap Transport
        const transporter = nodemailer.createTransport(
            MailtrapTransport({
                token: process.env.MAIL_TOKEN_MAILTRAP,
            })
        );

        const mailOptions = {
            from: {
                address: "hello@demomailtrap.co",
                name: "Mailtrap Test",
            },
            to: [email],
            subject: 'Reset Password Link',
            text: `Klik link ini untuk reset password: http://localhost:3000/reset-password/${resetToken}`,
            category: "Reset Password",
        };

        await transporter.sendMail(mailOptions);

        res.json({ message: 'Link reset password telah dikirim ke email' });

    } catch (error) {
        res.status(500).json({ message: 'Gagal mengirim email', error });
    }
};

// 4. RESET PASSWORD (Simpan Password Baru)
exports.resetPassword = async (req, res) => {
    const { token, newPassword } = req.body;

    try {
        // Cari user dengan token valid dan belum expired
        // NOW() adalah fungsi SQL untuk waktu sekarang
        const [users] = await db.execute(
            'SELECT * FROM users WHERE reset_token = ? AND reset_token_expiration > NOW()',
            [token]
        );

        if (users.length === 0) return res.status(400).json({ message: 'Token tidak valid atau kadaluarsa' });

        const user = users[0];
        const hashedPassword = await bcrypt.hash(newPassword, 10);

        // Update password baru dan hapus token lama
        await db.execute(
            'UPDATE users SET password = ?, reset_token = NULL, reset_token_expiration = NULL WHERE id = ?',
            [hashedPassword, user.id]
        );

        res.json({ message: 'Password berhasil diubah, silakan login kembali' });

    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });
    }
};