const db = require("./main")

async function getAllUsers() {
    try {
        const [rows] = await db.execute("SELECT * FROM users")
        console.log(rows)
    } catch (err) {
        console.log("ERROR:", err.message)
    }
}

async function getUserById(userId) {
    try{
        const sql = "SELECT * FROM USERS WHERE user_id = ?"
        const [result] = await  db.execute(sql,[userId])
        console.log(result)
    }catch(err){
        console.log("ERROR:", err.message)
    }
    
}

async function getUserBYEmail(email) {
    try{
        const sql = "SELECT * FROM USERS WHERE email = ?"
        const[result] = await db.execute(sql,[email])
        console.log(result)
    }catch(err){
        console.log("ERROR:", err.message)
    }
    
}
async function createUser(name, email, password, phone, designation, role) {
    try {
        const sql = "INSERT INTO users (name, email, password, phone, designation, role) VALUES (?,?,?,?,?,?)"
        const [result] = await db.execute(sql, [name, email, password, phone, designation, role])
        console.log("New user id:", result.userId)
    } catch (err) {
        console.log("ERROR:", err.message)
    }
}

async function updateUser(user_Id, name, phone, designation) {
    try {
        const sql = "UPDATE users SET name = ? ,WHERE user_id = ?"
        const [result] = await db.execute(sql, [name,id])
        console.log("New user id:", result.userId)
    } catch (err) {
        console.log("ERROR:", err.message)
    }
}


getAllUsers()
getUserById(2)
getUserBYEmail("priya.staff@gmail.com")
createUser("Raj","raj@gmail.com","raj123","9845657895","Java trainer","staff","active")



