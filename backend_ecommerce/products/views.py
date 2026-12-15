from django.http import JsonResponse
from .models import Product
from django.shortcuts import get_object_or_404

# Create your views here.
def product_list(request):
    products = Product.objects.all()

    data = []
    for product in products:
        data.append({
            'id': product.id,
            'name': product.name,
            'category': product.category,
            'description': product.description,
            'price': str(product.price),
            'size': product.size,
            'color': product.color,
            'stock': product.stock,
            'image': request.build_absolute_uri(product.image.url) if product.image else None,


        })
    return JsonResponse(data, safe=False)

def product_detail(request, product_id):
    product = get_object_or_404(Product, id=product_id)

    data = {
        'id': product.id,
        'name': product.name,
        'category': product.category,
        'description': product.description,
        'price': str(product.price),
        'size': product.size,
        'color': product.color,
        'stock': product.stock,
        'image': request.build_absolute_uri(product.image.url) if product.image else None,
    }
    return JsonResponse(data)