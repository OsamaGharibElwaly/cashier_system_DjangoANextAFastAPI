from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

from .serializers import ProductSerializer
from .services import ProductService
from apps.users.permissions import IsAdmin



class ProductDeleteView(APIView):

    permission_classes = [
        IsAdmin
    ]


class ProductListCreateView(APIView):


    def get(self, request):

        products = ProductService.get_products()

        serializer = ProductSerializer(
            products,
            many=True
        )

        return Response(
            serializer.data
        )



    def post(self, request):

        serializer = ProductSerializer(
            data=request.data
        )


        if serializer.is_valid():

            product = ProductService.create_product(
                serializer.validated_data
            )


            return Response(
                ProductSerializer(product).data,
                status=status.HTTP_201_CREATED
            )


        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )




class ProductDetailView(APIView):


    def get(self, request, pk):

        product = ProductService.get_product(pk)

        serializer = ProductSerializer(product)

        return Response(
            serializer.data
        )



    def put(self, request, pk):

        product = ProductService.get_product(pk)

        serializer = ProductSerializer(
            product,
            data=request.data
        )


        if serializer.is_valid():

            updated_product = ProductService.update_product(
                product,
                serializer.validated_data
            )

            return Response(
                ProductSerializer(updated_product).data
            )


        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )



    def delete(self, request, pk):

        try:

            product = ProductService.get_product(pk)

            ProductService.delete_product(product)


            return Response(
                status=status.HTTP_204_NO_CONTENT
            )


        except ValueError as error:


            return Response(
        {
                    "message": str(error)
                },
                status=status.HTTP_404_NOT_FOUND
            )