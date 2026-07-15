from django.urls import path
from . import views

urlpatterns = [
    path("", views.home, name="home"),
    path("video/<int:video_id>/", views.watch_video, name="watch_video"),
    path("video/<int:video_id>/bookmark/", views.add_bookmark, name="add_bookmark"),
]