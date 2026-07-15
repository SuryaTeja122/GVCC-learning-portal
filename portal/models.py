from django.db import models


# Create your models here.

class Video(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField()
    video_file = models.FileField(upload_to='videos/')
    thumbnail = models.ImageField(upload_to='thumbnails/')
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title
    

class Bookmark(models.Model):
    video = models.ForeignKey(Video, on_delete=models.CASCADE)
    bookmark_name = models.CharField(max_length=100, blank=True)
    timestamp = models.FloatField()

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.video.title} - {self.timestamp}"