from rest_framework import serializers
from .models import (
    Department, Student, Teacher, Room, Exam,
    SeatAllocationPlan, Seat, TeacherDuty, RecentActivity, SystemSettings
)

class DepartmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Department
        fields = '__all__'


class StudentSerializer(serializers.ModelSerializer):
    department_name = serializers.ReadOnlyField(source='department.name')
    department_code = serializers.ReadOnlyField(source='department.code')

    class Meta:
        model = Student
        fields = '__all__'


class TeacherSerializer(serializers.ModelSerializer):
    department_name = serializers.ReadOnlyField(source='department.name')

    class Meta:
        model = Teacher
        fields = '__all__'


class RoomSerializer(serializers.ModelSerializer):
    class Meta:
        model = Room
        fields = '__all__'


class ExamSerializer(serializers.ModelSerializer):
    department_name = serializers.ReadOnlyField(source='department.name')
    department_code = serializers.ReadOnlyField(source='department.code')

    class Meta:
        model = Exam
        fields = '__all__'


class SeatSerializer(serializers.ModelSerializer):
    student_name = serializers.ReadOnlyField(source='student.name')
    roll_number = serializers.ReadOnlyField(source='student.roll_number')
    student_department = serializers.ReadOnlyField(source='student.department.name')
    student_faculty = serializers.ReadOnlyField(source='student.faculty')
    student_semester = serializers.ReadOnlyField(source='student.semester')
    student_section = serializers.ReadOnlyField(source='student.section')

    class Meta:
        model = Seat
        fields = [
            'id', 'seat_number', 'desk_number', 'desk_position', 'row', 'col', 'student',
            'student_name', 'roll_number', 'student_department',
            'student_faculty', 'student_semester', 'student_section',
            'is_disabled', 'is_left_handed', 'is_reserved'
        ]


class SeatAllocationPlanSerializer(serializers.ModelSerializer):
    seats = SeatSerializer(many=True, read_only=True)
    room_number = serializers.ReadOnlyField(source='room.room_number')
    building = serializers.ReadOnlyField(source='room.building')
    course_name = serializers.ReadOnlyField(source='exam.course_name')
    course_code = serializers.ReadOnlyField(source='exam.course_code')
    exam_date = serializers.ReadOnlyField(source='exam.date')
    exam_time = serializers.ReadOnlyField(source='exam.time')
    exam_shift = serializers.ReadOnlyField(source='exam.shift')

    class Meta:
        model = SeatAllocationPlan
        fields = [
            'id', 'room', 'exam', 'room_number', 'building',
            'course_name', 'course_code', 'exam_date', 'exam_time', 'exam_shift',
            'seats', 'created_at'
        ]


class TeacherDutySerializer(serializers.ModelSerializer):
    room_number = serializers.ReadOnlyField(source='room.room_number')
    course_name = serializers.ReadOnlyField(source='exam.course_name')
    course_code = serializers.ReadOnlyField(source='exam.course_code')
    primary_name = serializers.ReadOnlyField(source='primary_invigilator.name')
    assistant_name = serializers.ReadOnlyField(source='assistant_invigilator.name')

    class Meta:
        model = TeacherDuty
        fields = [
            'id', 'room', 'exam', 'room_number', 'course_name', 'course_code',
            'primary_invigilator', 'primary_name',
            'assistant_invigilator', 'assistant_name',
            'warnings'
        ]


class RecentActivitySerializer(serializers.ModelSerializer):
    class Meta:
        model = RecentActivity
        fields = '__all__'


class SystemSettingsSerializer(serializers.ModelSerializer):
    class Meta:
        model = SystemSettings
        fields = '__all__'
