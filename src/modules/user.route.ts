import { Request, Response, Router } from "express";

const router = Router();

router.post('/',async(req: Request, res: Response) => 
{const{name,email,password} = req.body;
 const result = await pool.query(
    `INSERT INTO users (name,email,password) VALUES($1,$2,$3) RETURNING *`,
    [name,email,password]
 )
 res.status(201).json({ message: "User created successfully", data: result.rows[0] });
})

export default router;

//this is routed to the main file index.ts and then to the app.ts where it is used as a middleware