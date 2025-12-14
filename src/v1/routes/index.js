import { Router } from "express";

const v1Router = Router();

v1Router.route("/").get((req, res)=>{
    res.send(`<h2>hello from ${req.baseUrl}</h2>`);
});

export default v1Router;