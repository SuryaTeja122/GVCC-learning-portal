from django.shortcuts import render, get_object_or_404, redirect
from .models import Video, Bookmark

def home(request):
    videos = Video.objects.all()

    total_videos = Video.objects.count()
    total_bookmarks = Bookmark.objects.count()

    context = {
        "videos": videos,
        "total_videos": total_videos,
        "total_bookmarks": total_bookmarks,
    }

    return render(request, "home.html", context)

def watch_video(request, video_id):
    video = get_object_or_404(Video, id=video_id)
    bookmarks = Bookmark.objects.filter(video=video).order_by("timestamp")

    return render(request, "watch_video.html", {
        "video": video,
        "bookmarks": bookmarks
    })

def add_bookmark(request, video_id):

    if request.method == "POST":

        video = get_object_or_404(Video, id=video_id)

        name = request.POST.get("bookmark_name")

        timestamp = request.POST.get("timestamp")

        Bookmark.objects.create(
            video=video,
            bookmark_name=name,
            timestamp=timestamp
        )

    return redirect("watch_video", video_id=video_id)