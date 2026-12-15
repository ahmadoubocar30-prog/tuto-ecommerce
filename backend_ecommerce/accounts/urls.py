from django.urls import path
from . import views as userviews

urlpatterns = [
    path('signup', userviews.Signupview.as_view()),
]