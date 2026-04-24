import express from "express";
import { signup , signin} from "../controller/Auth.js";


const router = express.Router();


//create User
router.post("/signup", signup )

router.post("/signin", signin);





export default router;