const db= require('../db');

class User{
    static async createUser(name,email,password){
        const sql = "INSERT INTO users(name,email,password) VALUES(?,?,?)";
        db.execute(sql,[name,email,password]);
    }
    static async FindByEmail(email){
        const sql = "SELECT * FROM users WHERE email= ?";
        const [rows]= await db.execute(sql,[email]);
        return rows[0];
    }
    

}
module.exports = User;