from django.db import models

class Employee(models.Model):
    name = models.CharField(max_length=100)


    def __str__(self):
        return self.name

class Task(models.Model):
    employee = models.ForeignKey(Employee, on_delete=models.CASCADE, related_name='tasks')
    task_title = models.CharField(max_length=200)
    status = models.CharField(max_length=50, default='Pending')
    assigned_date = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.task_title

        