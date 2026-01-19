import express from "express";
//import { Router, type Router as ExpressRouter } from 'express';
import { Router } from "express";

export const router:Router = Router();

// POST /api/auth/register
router.post('/auth/register',);//<-register controller method here 
// POST /api/auth/login
router.post('/auth/login',); //<- Handler to be placed here to get hit ny the request
// POST /api/auth/logout
router.post('/auth/logout',);// <- handler for the logout process to be hit

// GET /api/tasks?page=1&limit=10&completed=false
router.get('/tasks?page=1&limit=10&completed=false')
//need tis to handle only 10 items at a time doing filtering where
//the task completion need to be false 

// POST /api/tasks
router.post('/tasks'); //<- Getall handler here
// GET /api/tasks/:id
router.get('/tasks/:id'); //<- Handler for specific task whose id to be 
// passed by 
// PUT /api/tasks/:id
router.post('/tasks/:id');
// DELETE /api/tasks/:id
router.delete('/tasks/:id');


export default router;