import { type User, type InsertUser, type School, type InsertSchool } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // School operations
  getAllSchools(): Promise<School[]>;
  getSchoolById(id: number): Promise<School | undefined>;
  createSchool(school: InsertSchool): Promise<School>;
  searchSchools(query: string): Promise<School[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private schools: Map<number, School>;
  private schoolIdCounter: number;

  constructor() {
    this.users = new Map();
    this.schools = new Map();
    this.schoolIdCounter = 1;
    
    // Add some initial schools for demonstration
    this.seedSchools();
  }

  private seedSchools() {
    const mockSchools: InsertSchool[] = [
      {
        name: "Delhi Public School",
        address: "Sector 45, R.K. Puram",
        city: "New Delhi",
        state: "Delhi",
        contact: "9876543210",
        email_id: "info@dps.edu.in",
        image: "https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=240"
      },
      {
        name: "St. Xavier's School",
        address: "Park Street, Central Kolkata",
        city: "Kolkata",
        state: "West Bengal",
        contact: "9876543211",
        email_id: "admin@stxaviers.edu.in",
        image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=240"
      },
      {
        name: "Amity International School",
        address: "Sector 46, Golf Course Road",
        city: "Gurgaon",
        state: "Haryana",
        contact: "9876543212",
        email_id: "contact@amity.edu.in",
        image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=240"
      },
      {
        name: "The Shri Ram School",
        address: "Aravali Hills, DLF Phase IV",
        city: "Gurgaon",
        state: "Haryana",
        contact: "9876543213",
        email_id: "info@tsrs.org",
        image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=240"
      }
    ];

    mockSchools.forEach(school => {
      this.createSchool(school);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getAllSchools(): Promise<School[]> {
    return Array.from(this.schools.values());
  }

  async getSchoolById(id: number): Promise<School | undefined> {
    return this.schools.get(id);
  }

  async createSchool(insertSchool: InsertSchool): Promise<School> {
    const id = this.schoolIdCounter++;
    const school: School = { 
      id,
      name: insertSchool.name,
      address: insertSchool.address,
      city: insertSchool.city,
      state: insertSchool.state,
      contact: insertSchool.contact,
      email_id: insertSchool.email_id,
      image: insertSchool.image
    };
    this.schools.set(id, school);
    return school;
  }

  async searchSchools(query: string): Promise<School[]> {
    const schools = Array.from(this.schools.values());
    if (!query) return schools;
    
    const searchTerm = query.toLowerCase();
    return schools.filter(school => 
      school.name.toLowerCase().includes(searchTerm) ||
      school.city.toLowerCase().includes(searchTerm) ||
      school.state.toLowerCase().includes(searchTerm)
    );
  }
}

export const storage = new MemStorage();
