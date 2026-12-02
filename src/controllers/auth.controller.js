import { generateToken } from "../utils/token-generator.js";

export const login = async (req, res) => {
    const { email, password } = req.body ?? {};

    const default_user = {
        id: 1,
        email: process.env.DEMO_EMAIL,
        password: process.env.DEMO_PASSWORD
    };

    if (!email || !password) {
        return res.status(422).json({
            error: "Email y contraseña son obligatorios"
        });
    }

    if (
        email !== default_user.email ||
        password !== default_user.password
    ) {
        return res.status(401).json({
            error: "Credenciales incorrectas"
        });
    }

    const user = {
        id: default_user.id,
        email
    };

    const token = generateToken(user);

    res.json({ token });
};