import { z } from 'zod';

const nonEmpty = z.string().trim().min(1);
const email = z.string().trim().email();

export const createStudentSchema = z.object({
  body: z.object({
    rollNumber: nonEmpty,
    name: nonEmpty,
    email,
    department: nonEmpty,
    semester: z.coerce.number().int().min(1).max(12),
    section: nonEmpty.optional(),
    registeredCourses: z.union([nonEmpty, z.array(nonEmpty)]).default([]),
  }),
});

export const updateStudentSchema = z.object({
  body: z.object({
    rollNumber: nonEmpty.optional(),
    name: nonEmpty.optional(),
    email: email.optional(),
    department: nonEmpty.optional(),
    semester: z.coerce.number().int().min(1).max(12).optional(),
    section: nonEmpty.optional(),
    registeredCourses: z.array(nonEmpty).optional(),
  }).strict().refine((body) => Object.keys(body).length > 0, 'At least one field is required'),
  params: z.object({ id: nonEmpty }),
});

export const createTeacherSchema = z.object({
  body: z.object({
    employeeId: nonEmpty,
    name: nonEmpty,
    email,
    department: nonEmpty,
    designation: nonEmpty.optional(),
    phone: nonEmpty.optional(),
  }),
});

export const createRoomSchema = z.object({
  body: z.object({
    roomNumber: nonEmpty,
    building: nonEmpty.optional(),
    floor: z.coerce.number().int().min(0).max(200).optional(),
    rows: z.coerce.number().int().min(1).max(200),
    columns: z.coerce.number().int().min(1).max(200),
    benchCapacity: z.coerce.number().int().min(1).max(10).optional(),
  }),
});

export const createExamSchema = z.object({
  body: z.object({
    courseCode: nonEmpty,
    courseName: nonEmpty,
    department: nonEmpty,
    examDate: z.iso.date(),
    startTime: z.iso.time({ precision: -1 }),
    endTime: z.iso.time({ precision: -1 }),
  }).refine((body) => body.endTime > body.startTime, {
    message: 'End time must be after start time',
    path: ['endTime'],
  }),
});

export const updateExamStatusSchema = z.object({
  body: z.object({ status: z.enum(['Scheduled', 'Ongoing', 'Completed', 'Cancelled']) }),
  params: z.object({ id: nonEmpty }),
});

export const updateSettingsSchema = z.object({
  body: z.object({
    antiCheatingLevel: z.enum(['Strict', 'Moderate', 'Standard']).optional(),
    seatGapPattern: z.enum(['Alternate Columns', 'Alternate Benches', 'Diagonal']).optional(),
    allowSameDeptBench: z.boolean().optional(),
    notifyEmail: z.boolean().optional(),
    autoDutyDistribution: z.boolean().optional(),
  }).strict().refine((body) => Object.keys(body).length > 0, 'At least one setting is required'),
});
