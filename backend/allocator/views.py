from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.filters import SearchFilter, OrderingFilter
from django.db.models import Q
from drf_spectacular.utils import extend_schema, OpenApiParameter

from .models import (
    Department, Student, Teacher, Room, Exam,
    SeatAllocationPlan, Seat, TeacherDuty, RecentActivity, SystemSettings
)
from .serializers import (
    DepartmentSerializer, StudentSerializer, TeacherSerializer,
    RoomSerializer, ExamSerializer, SeatAllocationPlanSerializer,
    SeatSerializer, TeacherDutySerializer, RecentActivitySerializer,
    SystemSettingsSerializer
)
from .algorithms import generate_intelligent_seating, generate_dual_desk_seating


class DepartmentViewSet(viewsets.ModelViewSet):
    """
    CRUD Viewset for University Departments.
    """
    queryset = Department.objects.all()
    serializer_class = DepartmentSerializer
    filter_backends = [SearchFilter, OrderingFilter]
    search_fields = ['name', 'code', 'faculty']


class StudentViewSet(viewsets.ModelViewSet):
    """
    CRUD Viewset for Students.
    Supports filtering by department, semester, and status.
    """
    queryset = Student.objects.select_related('department').all()
    serializer_class = StudentSerializer
    filter_backends = [SearchFilter, OrderingFilter]
    search_fields = ['name', 'roll_number', 'email', 'phone']
    ordering_fields = ['name', 'roll_number', 'semester']

    def get_queryset(self):
        queryset = Student.objects.select_related('department').all()
        department_id = self.request.query_params.get('department')
        semester = self.request.query_params.get('semester')
        status = self.request.query_params.get('status')
        
        if department_id:
            queryset = queryset.filter(department_id=department_id)
        if semester:
            queryset = queryset.filter(semester=semester)
        if status:
            queryset = queryset.filter(status=status)
        return queryset


class TeacherViewSet(viewsets.ModelViewSet):
    """
    CRUD Viewset for Faculty Teachers & Invigilators.
    """
    queryset = Teacher.objects.select_related('department').all()
    serializer_class = TeacherSerializer
    filter_backends = [SearchFilter, OrderingFilter]
    search_fields = ['name', 'email', 'phone']

    def get_queryset(self):
        queryset = Teacher.objects.select_related('department').all()
        availability = self.request.query_params.get('availability')
        if availability:
            queryset = queryset.filter(availability=availability)
        return queryset


class RoomViewSet(viewsets.ModelViewSet):
    """
    CRUD Viewset for Exam Rooms and Examination Halls.
    """
    queryset = Room.objects.all()
    serializer_class = RoomSerializer
    filter_backends = [SearchFilter, OrderingFilter]
    search_fields = ['room_number', 'building']


class ExamViewSet(viewsets.ModelViewSet):
    """
    CRUD Viewset for Scheduled Examinations.
    """
    queryset = Exam.objects.select_related('department').all()
    serializer_class = ExamSerializer
    filter_backends = [SearchFilter, OrderingFilter]
    search_fields = ['course_code', 'course_name']

    def get_queryset(self):
        queryset = Exam.objects.select_related('department').all()
        date = self.request.query_params.get('date')
        department = self.request.query_params.get('department')
        shift = self.request.query_params.get('shift')
        if date:
            queryset = queryset.filter(date=date)
        if department:
            queryset = queryset.filter(department_id=department)
        if shift:
            queryset = queryset.filter(shift=shift)
        return queryset


class SeatAllocationPlanViewSet(viewsets.ModelViewSet):
    """
    ViewSet for Seat Allocation Plans.
    Includes automated algorithms for matrix seating and smart dual-desk anti-cheating seating.
    """
    queryset = SeatAllocationPlan.objects.select_related('room', 'exam').prefetch_related('seats__student__department').all()
    serializer_class = SeatAllocationPlanSerializer

    @extend_schema(
        summary="Generate Matrix Seating Plan",
        description="Generates standard matrix seating layout (6 columns x 10 rows grid) for an exam in a room.",
        responses={201: SeatAllocationPlanSerializer}
    )
    @action(detail=False, methods=['post'], url_path='generate')
    def generate_plan(self, request):
        room_id = request.data.get('room_id')
        exam_id = request.data.get('exam_id')
        algorithm = request.data.get('algorithm', 'alternating-columns')
        reserved_seats = request.data.get('reserved_seats', None)

        if not room_id or not exam_id:
            return Response(
                {"error": "Both 'room_id' and 'exam_id' parameters are required."},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            room = Room.objects.get(id=room_id)
            exam = Exam.objects.get(id=exam_id)
        except (Room.DoesNotExist, Exam.DoesNotExist) as e:
            return Response(
                {"error": str(e)},
                status=status.HTTP_404_NOT_FOUND
            )

        plan = generate_intelligent_seating(
            room=room,
            exam=exam,
            algorithm=algorithm,
            reserved_seats=reserved_seats
        )

        RecentActivity.objects.create(
            type='allocation',
            message=f"Seating system generated matrix plan for Room {room.room_number} ({exam.course_name}) using {algorithm}",
            user=request.user.username if request.user.is_authenticated else "System Administrator"
        )

        serializer = self.get_serializer(plan)
        return Response(serializer.data, status=status.HTTP_201_CREATED)

    @extend_schema(
        summary="Generate Smart Dual-Desk Seating Plan",
        description="Generates anti-cheating Dual-Desk seating (30 desks x 2 seats = 60 candidates) with cross-section/cross-programme interleaving.",
        responses={201: SeatAllocationPlanSerializer}
    )
    @action(detail=False, methods=['post'], url_path='generate-dual-desk')
    def generate_dual_desk(self, request):
        room_id = request.data.get('room_id')
        exam_id = request.data.get('exam_id')
        secondary_exam_id = request.data.get('secondary_exam_id', None)
        reserved_desks = request.data.get('reserved_desks', None)

        if not room_id or not exam_id:
            return Response(
                {"error": "Both 'room_id' and 'exam_id' parameters are required."},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            room = Room.objects.get(id=room_id)
            exam = Exam.objects.get(id=exam_id)
            secondary_exam = Exam.objects.get(id=secondary_exam_id) if secondary_exam_id else None
        except (Room.DoesNotExist, Exam.DoesNotExist) as e:
            return Response(
                {"error": str(e)},
                status=status.HTTP_404_NOT_FOUND
            )

        plan = generate_dual_desk_seating(
            room=room,
            exam=exam,
            secondary_exam=secondary_exam,
            reserved_desks=reserved_desks
        )

        RecentActivity.objects.create(
            type='allocation',
            message=f"Seating system generated Dual-Desk anti-cheating plan for Room {room.room_number} ({exam.course_name})",
            user=request.user.username if request.user.is_authenticated else "System Administrator"
        )

        serializer = self.get_serializer(plan)
        return Response(serializer.data, status=status.HTTP_201_CREATED)


class TeacherDutyViewSet(viewsets.ModelViewSet):
    """
    CRUD Viewset for Teacher Invigilation Duties.
    """
    queryset = TeacherDuty.objects.select_related('room', 'exam', 'primary_invigilator', 'assistant_invigilator').all()
    serializer_class = TeacherDutySerializer

    @extend_schema(
        summary="Auto-Allocate Invigilation Duties",
        description="Automatically schedules invigilators matching department constraints, duty quotas, and room capacities.",
        responses={200: TeacherDutySerializer(many=True)}
    )
    @action(detail=False, methods=['post'], url_path='auto-allocate')
    def auto_allocate(self, request):
        exams = Exam.objects.all()
        rooms = Room.objects.all()
        teachers = list(Teacher.objects.filter(availability='Available'))

        if not teachers:
            return Response(
                {"error": "No available teachers found for scheduling duty."},
                status=status.HTTP_400_BAD_REQUEST
            )

        allocated_duties = []
        teacher_index = 0

        for exam in exams:
            for room in rooms:
                duty, created = TeacherDuty.objects.get_or_create(room=room, exam=exam)
                
                if not duty.primary_invigilator and teachers:
                    primary = teachers[teacher_index % len(teachers)]
                    if primary.assigned_duties < primary.max_duties:
                        duty.primary_invigilator = primary
                        primary.assigned_duties += 1
                        primary.save()
                        teacher_index += 1

                if room.capacity > 40 and not duty.assistant_invigilator and teachers:
                    assistant = teachers[teacher_index % len(teachers)]
                    if assistant != duty.primary_invigilator and assistant.assigned_duties < assistant.max_duties:
                        duty.assistant_invigilator = assistant
                        assistant.assigned_duties += 1
                        assistant.save()
                        teacher_index += 1

                warnings = []
                if duty.primary_invigilator and duty.primary_invigilator.department == exam.department:
                    warnings.append("Primary invigilator is from the same department as the exam (Possible conflict of interest)")

                duty.warnings = warnings
                duty.save()
                allocated_duties.append(duty)

        RecentActivity.objects.create(
            type='duty',
            message=f"Automated duty scheduler completed invigilation plans for {len(allocated_duties)} exams",
            user=request.user.username if request.user.is_authenticated else "System Scheduler"
        )

        serializer = self.get_serializer(allocated_duties, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)


class RecentActivityViewSet(viewsets.ReadOnlyModelViewSet):
    """
    Read-only audit trail logs.
    """
    queryset = RecentActivity.objects.all()
    serializer_class = RecentActivitySerializer


class SystemSettingsViewSet(viewsets.ModelViewSet):
    """
    Global ERP configuration settings.
    """
    queryset = SystemSettings.objects.all()
    serializer_class = SystemSettingsSerializer

    def get_queryset(self):
        if not SystemSettings.objects.exists():
            SystemSettings.objects.create()
        return SystemSettings.objects.all()

    @action(detail=False, methods=['get'], url_path='health')
    def health_check(self, request):
        return Response({
            "status": "healthy",
            "system": "MenteX University Examination System Backend",
            "database": "connected",
            "version": "1.0.0"
        }, status=status.HTTP_200_OK)

