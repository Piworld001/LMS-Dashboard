from django.core.validators import MaxValueValidator
from django.db import models

# Create your models here.

class Course(models.Model):
    STATUS_CHOICES = [("Active", "Active"), ("Upcoming", "Upcoming"), ("Draft", "Draft")]

    title = models.CharField(max_length=100, unique=True)
    instructor = models.CharField(max_length=100)
    duration = models.CharField(max_length=50)
    enrolled = models.PositiveIntegerField(default=0)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default="Upcoming")

    def __str__(self):
        return self.title


class Student(models.Model):
    STATUS_CHOICES = [("Active", "Active"), ("Completed", "Completed"), ("Inactive", "Inactive")]

    name = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    course = models.CharField(max_length=100)
    progress = models.PositiveIntegerField(default=0, validators=[MaxValueValidator(100)])
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default="Active")

    def __str__(self):
        return self.name
