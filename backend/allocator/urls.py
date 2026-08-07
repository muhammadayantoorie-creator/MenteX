from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    DepartmentViewSet, StudentViewSet, TeacherViewSet, RoomViewSet,
    ExamViewSet, SeatAllocationPlanViewSet, TeacherDutyViewSet,
    RecentActivityViewSet, SystemSettingsViewSet
)

# Initialize standard DRF DefaultRouter
router = DefaultRouter()
router.register(r'departments', DepartmentViewSet, basename='department')
router.register(r'students', StudentViewSet, basename='student')
router.register(r'teachers', TeacherViewSet, basename='teacher')
router.register(r'rooms', RoomViewSet, basename='room')
router.register(r'exams', ExamViewSet, basename='exam')
router.register(r'seat-allocations', SeatAllocationPlanViewSet, basename='seat-allocation')
router.register(r'teacher-duties', TeacherDutyViewSet, basename='teacher-duty')
router.register(r'activities', RecentActivityViewSet, basename='activity')
router.register(r'settings', SystemSettingsViewSet, basename='settings')

urlpatterns = [
    path('', include(router.urls)),
]
