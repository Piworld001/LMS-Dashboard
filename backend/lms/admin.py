from django.contrib import admin
from .models import Course, Student

# Register your models here.

@admin.register(Course)
class CourseAdmin(admin.ModelAdmin):
    list_display = ("title", "instructor", "duration", "enrolled", "status")


@admin.register(Student)
class StudentAdmin(admin.ModelAdmin):
    list_display = ("name", "email", "course", "progress", "status")
    list_filter = ("status", "course")
    search_fields = ("name", "email")