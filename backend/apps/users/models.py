from django.contrib.auth.models import AbstractUser
from django.db import models



class User(AbstractUser):


    class Role(models.TextChoices):

        ADMIN = "ADMIN", "Admin"

        CASHIER = "CASHIER", "Cashier"



    role = models.CharField(

        max_length=20,

        choices=Role.choices,

        default=Role.CASHIER

    )


    def __str__(self):

        return self.username