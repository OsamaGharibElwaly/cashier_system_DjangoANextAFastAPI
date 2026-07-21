from .models import User



class UserRepository:


    @staticmethod
    def get_all():

        return User.objects.all()



    @staticmethod
    def get_by_id(user_id):

        return User.objects.get(
            id=user_id
        )



    @staticmethod
    def create(data):

        return User.objects.create_user(
            **data
        )