from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

from .services import UserService
from .serializers import UserSerializer



class UserListCreateView(APIView):


    def get(self, request):

        users = UserService.get_users()


        serializer = UserSerializer(
            users,
            many=True
        )


        return Response(
            serializer.data
        )



    def post(self, request):

        user = UserService.create_user(
            request.data
        )


        serializer = UserSerializer(
            user
        )


        return Response(

            serializer.data,

            status=status.HTTP_201_CREATED

        )
    

