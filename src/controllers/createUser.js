import { users } from "../store/users.js";


export const createUser = (req, res) => {    
    if (
        !req.body
        || !req.body.username
        || !req.body.email
        || !req.body.password
    ) {
        return res.status(400).json({
            message: "Missing required fields."
        })
    }

    const {
        username,
        email,
        password
    } = req.body;

    // Finne en bruker i users som matcher med email
    const existingUser = users.find(userObj => userObj.username === username);
    if (existingUser) {
        return res.status(409).json({
            message: "Username already in use!"
        })
    }

    const user = {
        id: users.length + 1, // IKKE BEST PRACTICE
        username,
        email,
        password
    }
    users.push(user)
    res.status(201).json({
        message: "User created successfully!",
        data: user
    })
}