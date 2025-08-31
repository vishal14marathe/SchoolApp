import type { Express } from "express";
import express from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertSchoolSchema } from "@shared/schema";
import { z } from "zod";
import multer from "multer";
import path from "path";
import fs from "fs";

// Configure multer for file uploads
const uploadDir = path.join(process.cwd(), 'schoolImages');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const upload = multer({
  storage: multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
      cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    }
  }),
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed!'));
    }
  }
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all schools
  app.get('/api/schools', async (req, res) => {
    try {
      const schools = await storage.getAllSchools();
      res.json(schools);
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch schools' });
    }
  });

  // Search schools
  app.get('/api/schools/search', async (req, res) => {
    try {
      const query = req.query.q as string || '';
      const schools = await storage.searchSchools(query);
      res.json(schools);
    } catch (error) {
      res.status(500).json({ message: 'Failed to search schools' });
    }
  });

  // Get single school
  app.get('/api/schools/:id', async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: 'Invalid school ID' });
      }
      
      const school = await storage.getSchoolById(id);
      if (!school) {
        return res.status(404).json({ message: 'School not found' });
      }
      
      res.json(school);
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch school' });
    }
  });

  // Create new school with image upload
  app.post('/api/schools', upload.single('image'), async (req, res) => {
    try {
      // Validate form data
      const validatedData = insertSchoolSchema.parse({
        name: req.body.name,
        address: req.body.address,
        city: req.body.city,
        state: req.body.state,
        contact: req.body.contact,
        email_id: req.body.email_id,
        image: req.file ? `/schoolImages/${req.file.filename}` : req.body.image
      });

      const school = await storage.createSchool(validatedData);
      res.status(201).json(school);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          message: 'Validation failed', 
          errors: error.errors 
        });
      }
      res.status(500).json({ message: 'Failed to create school' });
    }
  });

  // Serve uploaded images
  app.use('/schoolImages', express.static(uploadDir));

  const httpServer = createServer(app);
  return httpServer;
}
