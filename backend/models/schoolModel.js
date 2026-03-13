const db = require('../db');

class School {
    static async registerSchool(name,location,phone,images){
        const sql= 'INSERT INTO school(name,location,phone,images) VALUES(?,?,?,?)';
        db.execute(sql,[name,location,phone,images]);
    }

    static async allSchool(){
        const sql= 'SELECT * FROM school';
         const [rows] = await db.execute(sql);
       return rows;
    }
    static async getSchool(id){
    const sql= 'SELECT * FROM school WHERE id=?';
    const [rows] = await db.execute(sql,[id]);
    return rows;
    }
    static async updateSchool(id,name, location,phone,images){
    const sql= 'UPDATE school SET name=?, location=?, phone=? , images=? WHERE id=?';
    db.execute(sql,[name,location,phone,images,id]);
    }
    static async deleteSchool(id){
    const sql= 'DELETE FROM school WHERE id=?';
    db.execute(sql,[id]);
    }
}
module .exports = School;