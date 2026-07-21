from .repositories import ProductRepository


class ProductService:


    @staticmethod
    def get_products():

        return ProductRepository.get_all()



    @staticmethod
    def get_product(product_id):

        product = ProductRepository.get_by_id(product_id)


        if not product:

            raise ValueError(
                "Product not found"
            )


        return product



    @staticmethod
    def create_product(data):

        if data["price"] <= 0:

            raise ValueError(
                "Price must be greater than zero"
            )


        return ProductRepository.create(
            data
        )



    @staticmethod
    def update_product(product, data):

        return ProductRepository.update(
            product,
            data
        )



    @staticmethod
    def delete_product(product):

        return ProductRepository.delete(
            product
        )