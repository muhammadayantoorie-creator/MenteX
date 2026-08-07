import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { db, UserStore } from '../database/db';
import { CONFIG } from '../config/config';
import { AppError } from '../middleware/error.middleware';

export class AuthService {
  static async login(email: string, password: string) {
    const user = db.users.find((u) => u.email.toLowerCase() === email.toLowerCase());

    if (!user) {
      throw new AppError('Invalid email or password credentials.', 401);
    }

    const isValidPassword = await bcrypt.compare(password, user.passwordHash);
    if (!isValidPassword) {
      throw new AppError('Invalid email or password credentials.', 401);
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role, name: user.name },
      CONFIG.JWT_SECRET as jwt.Secret,
      { expiresIn: '7d' }
    );

    db.addActivity(user.name, 'User Login', `Role: ${user.role}`, 'info');

    return {
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
      token,
    };
  }

  static async register(userData: {
    email: string;
    password: string;
    name: string;
    role: 'Admin' | 'Teacher' | 'Student';
  }) {
    const existing = db.users.find((u) => u.email.toLowerCase() === userData.email.toLowerCase());
    if (existing) {
      throw new AppError('A user with this email address already exists.', 400);
    }

    const passwordHash = await bcrypt.hash(userData.password, 10);
    const newUser: UserStore = {
      id: `u-${Date.now()}`,
      email: userData.email,
      passwordHash,
      name: userData.name,
      role: userData.role,
      createdAt: new Date().toISOString(),
    };

    db.users.push(newUser);

    // Also link profile record if Teacher or Student
    if (userData.role === 'Student') {
      db.students.push({
        id: `s-${Date.now()}`,
        rollNumber: `STU-${Math.floor(1000 + Math.random() * 9000)}`,
        name: userData.name,
        email: userData.email,
        department: 'Computer Science',
        semester: 1,
        section: 'A',
        registeredCourses: ['CS101'],
      });
    } else if (userData.role === 'Teacher') {
      db.teachers.push({
        id: `t-${Date.now()}`,
        employeeId: `FAC-${Math.floor(1000 + Math.random() * 9000)}`,
        name: userData.name,
        email: userData.email,
        department: 'Computer Science',
        designation: 'Assistant Professor',
        phone: '+1-555-0100',
        assignedDutiesCount: 0,
      });
    }

    db.addActivity('System Admin', 'Registered New User', `${userData.name} (${userData.role})`, 'success');

    const token = jwt.sign(
      { id: newUser.id, email: newUser.email, role: newUser.role, name: newUser.name },
      CONFIG.JWT_SECRET as jwt.Secret,
      { expiresIn: '7d' }
    );

    return {
      user: {
        id: newUser.id,
        email: newUser.email,
        name: newUser.name,
        role: newUser.role,
      },
      token,
    };
  }

  static async getProfile(userId: string) {
    const user = db.users.find((u) => u.id === userId);
    if (!user) {
      throw new AppError('User profile not found.', 404);
    }

    let extraProfile = null;
    if (user.role === 'Student') {
      extraProfile = db.students.find((s) => s.email === user.email);
    } else if (user.role === 'Teacher') {
      extraProfile = db.teachers.find((t) => t.email === user.email);
    }

    return {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      profileDetails: extraProfile,
    };
  }
}
