import uuid
from django.db import models

class FacultyType(models.TextChoices):
    ENGINEERING = 'Engineering', 'Engineering'
    IT = 'Information Technology', 'Information Technology'


class Department(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    name = models.CharField(max_length=150, unique=True)
    code = models.CharField(max_length=15, unique=True)
    faculty = models.CharField(max_length=50, choices=FacultyType.choices)

    def __str__(self):
        return f"{self.name} ({self.code})"


class StudentStatus(models.TextChoices):
    ACTIVE = 'Active', 'Active'
    SUSPENDED = 'Suspended', 'Suspended'
    ON_LEAVE = 'On Leave', 'On Leave'


class Student(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    roll_number = models.CharField(max_length=50, unique=True, db_index=True)
    name = models.CharField(max_length=150)
    faculty = models.CharField(max_length=50, choices=FacultyType.choices)
    department = models.ForeignKey(Department, on_delete=models.CASCADE, related_name='students')
    semester = models.IntegerField(default=1)
    section = models.CharField(max_length=10)
    email = models.EmailField(unique=True)
    phone = models.CharField(max_length=20, blank=True, null=True)
    status = models.CharField(max_length=20, choices=StudentStatus.choices, default=StudentStatus.ACTIVE)
    avatar_url = models.URLField(max_length=500, blank=True, null=True)
    qr_code_data = models.TextField(blank=True, null=True)
    is_disabled = models.BooleanField(default=False)
    is_left_handed = models.BooleanField(default=False)

    def __str__(self):
        return f"{self.name} ({self.roll_number})"


class TeacherAvailability(models.TextChoices):
    AVAILABLE = 'Available', 'Available'
    ON_LEAVE = 'On Leave', 'On Leave'
    BUSY = 'Busy', 'Busy'


class Teacher(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    name = models.CharField(max_length=150)
    department = models.ForeignKey(Department, on_delete=models.CASCADE, related_name='teachers')
    email = models.EmailField(unique=True)
    phone = models.CharField(max_length=20, blank=True, null=True)
    availability = models.CharField(max_length=20, choices=TeacherAvailability.choices, default=TeacherAvailability.AVAILABLE)
    max_duties = models.IntegerField(default=5)
    assigned_duties = models.IntegerField(default=0)

    def __str__(self):
        return self.name


class RoomStatus(models.TextChoices):
    AVAILABLE = 'Available', 'Available'
    FULL = 'Full', 'Full'
    MAINTENANCE = 'Maintenance', 'Maintenance'


class Room(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    room_number = models.CharField(max_length=50, unique=True)
    building = models.CharField(max_length=100)
    floor = models.IntegerField(default=0)
    capacity = models.IntegerField(default=60)
    occupied_seats = models.IntegerField(default=0)
    status = models.CharField(max_length=20, choices=RoomStatus.choices, default=RoomStatus.AVAILABLE)

    def __str__(self):
        return f"{self.room_number} - {self.building}"


class ExamShift(models.TextChoices):
    MORNING = 'Morning Shift', 'Morning Shift'
    EVENING = 'Evening Shift', 'Evening Shift'


class Exam(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    faculty = models.CharField(max_length=50, choices=FacultyType.choices)
    department = models.ForeignKey(Department, on_delete=models.CASCADE, related_name='exams')
    semester = models.IntegerField(default=1, db_index=True)
    course_code = models.CharField(max_length=20, db_index=True)
    course_name = models.CharField(max_length=150)
    date = models.DateField(db_index=True)
    time = models.TimeField()
    shift = models.CharField(max_length=20, choices=ExamShift.choices, default=ExamShift.MORNING, db_index=True)
    duration = models.IntegerField(help_text="Duration in minutes")
    students_count = models.IntegerField(default=0)

    class Meta:
        ordering = ['date', 'time']
        indexes = [
            models.Index(fields=['date', 'shift']),
            models.Index(fields=['course_code', 'department']),
        ]

    def __str__(self):
        return f"{self.course_code} - {self.course_name} ({self.shift})"


class SeatAllocationPlan(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    room = models.ForeignKey(Room, on_delete=models.CASCADE, related_name='allocations')
    exam = models.ForeignKey(Exam, on_delete=models.CASCADE, related_name='allocations')
    created_at = models.DateTimeField(auto_now_add=True, db_index=True)

    class Meta:
        unique_together = ('room', 'exam')

    def __str__(self):
        return f"Allocation: {self.room.room_number} for {self.exam.course_name}"


class DeskPosition(models.TextChoices):
    LEFT = 'Left Seat', 'Left Seat'
    RIGHT = 'Right Seat', 'Right Seat'
    SINGLE = 'Single Seat', 'Single Seat'


class Seat(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    allocation_plan = models.ForeignKey(SeatAllocationPlan, on_delete=models.CASCADE, related_name='seats')
    seat_number = models.CharField(max_length=10, db_index=True) # e.g. "A-01" or "D-15-L"
    desk_number = models.IntegerField(default=1, db_index=True) # 1-30 desks per room
    desk_position = models.CharField(max_length=20, choices=DeskPosition.choices, default=DeskPosition.SINGLE)
    row = models.IntegerField(default=0) # 0-9
    col = models.IntegerField(default=0) # 0-5
    student = models.ForeignKey(Student, on_delete=models.SET_NULL, null=True, blank=True, related_name='assigned_seats')
    is_disabled = models.BooleanField(default=False)
    is_left_handed = models.BooleanField(default=False)
    is_reserved = models.BooleanField(default=False)

    class Meta:
        ordering = ['row', 'col', 'desk_number']
        indexes = [
            models.Index(fields=['allocation_plan', 'seat_number']),
            models.Index(fields=['allocation_plan', 'desk_number']),
        ]

    def __str__(self):
        return f"Seat {self.seat_number} in Plan {self.allocation_plan.id}"


class TeacherDuty(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    room = models.ForeignKey(Room, on_delete=models.CASCADE, related_name='duties')
    exam = models.ForeignKey(Exam, on_delete=models.CASCADE, related_name='duties')
    primary_invigilator = models.ForeignKey(Teacher, on_delete=models.SET_NULL, null=True, blank=True, related_name='primary_duties')
    assistant_invigilator = models.ForeignKey(Teacher, on_delete=models.SET_NULL, null=True, blank=True, related_name='assistant_duties')
    warnings = models.JSONField(default=list, blank=True)

    class Meta:
        unique_together = ('room', 'exam')

    def __str__(self):
        return f"Duty: Room {self.room.room_number} - Exam {self.exam.course_code}"


class ActivityType(models.TextChoices):
    ALLOCATION = 'allocation', 'allocation'
    DUTY = 'duty', 'duty'
    EXAM = 'exam', 'exam'
    STUDENT = 'student', 'student'
    SETTING = 'setting', 'setting'


class RecentActivity(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    type = models.CharField(max_length=20, choices=ActivityType.choices)
    message = models.TextField()
    timestamp = models.DateTimeField(auto_now_add=True)
    user = models.CharField(max_length=150)

    class Meta:
        ordering = ['-timestamp']
        verbose_name_plural = "Recent Activities"

    def __str__(self):
        return f"{self.user}: {self.message[:50]}"


class SystemSettings(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    university_name = models.CharField(max_length=200, default="National University of Technology")
    academic_year = models.CharField(max_length=20, default="2026-2027")
    exam_session = models.CharField(max_length=50, default="Terminal Exams")
    default_room_capacity = models.IntegerField(default=60)
    email_sender = models.EmailField(default="exams@nutech.edu.pk")
    whatsapp_gateway = models.CharField(max_length=150, blank=True, null=True)
    theme = models.CharField(max_length=10, choices=[('light', 'Light'), ('dark', 'Dark')], default='light')
    allow_self_schedule_download = models.BooleanField(default=True)

    def __str__(self):
        return f"System Settings - {self.university_name}"
