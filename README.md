# 🎓 GVCC Learning Portal

A modern **Django-based Learning Management System (LMS)** that enables users to watch educational videos, bookmark important timestamps, continue watching from where they left off, search for courses, and enjoy a responsive, premium user interface.

---

## 🌐 Live Demo

**Live Website:** https://gvcc-learning-portal-o2d3.onrender.com

---

## 📸 Screenshots

> Add screenshots of the following pages:

- 🏠 Home Page
- 🎥 Video Player
- ⭐ Bookmark Feature
- 📊 Dashboard Cards
- 🔍 Search Functionality
- 🌙 Dark Mode
- ⚙️ Django Admin Panel

---

## ✨ Features

### 📚 Learning Features
- Watch educational videos
- Video thumbnails
- Continue watching from the last watched position
- Video progress bar
- Bookmark important timestamps
- Resume video from bookmarks
- Real-time video search

### 🎨 UI Features
- Premium Hero Banner
- Responsive Dashboard Cards
- Dark / Light Theme Toggle
- Professional Navbar
- Modern Card Design
- Responsive Layout

### 🔒 Security Features
- Screenshot protection
- Right-click disabled on video page
- Keyboard shortcut restrictions (where implemented)

### ⚙️ Admin Features
- Upload videos
- Upload thumbnails
- Manage courses
- Manage bookmarks
- Django Admin Panel

---

# 🛠️ Tech Stack

### Frontend
- HTML5
- CSS3
- Bootstrap 5
- JavaScript

### Backend
- Python
- Django

### Database
- SQLite

### Deployment
- Render
- Gunicorn
- WhiteNoise

---

# 📂 Project Structure

```
gvcc-learning-portal/
│
├── learning_portal/
│   ├── settings.py
│   ├── urls.py
│   └── wsgi.py
│
├── portal/
│   ├── models.py
│   ├── views.py
│   ├── urls.py
│   ├── admin.py
│   └── migrations/
│
├── media/
│   ├── thumbnails/
│   └── videos/
│
├── static/
│   ├── css/
│   ├── js/
│   └── images/
│
├── templates/
│
├── manage.py
├── requirements.txt
├── build.sh
└── README.md
```

---

# 🚀 Installation

## Clone Repository

```bash
git clone https://github.com/SuryaTeja122/GVCC-learning-portal

cd gvcc-learning-portal
```

---

## Create Virtual Environment

### Windows

```bash
python -m venv venv

venv\Scripts\activate
```

### Linux / macOS

```bash
python3 -m venv venv

source venv/bin/activate
```

---

## Install Dependencies

```bash
pip install -r requirements.txt
```

---

## Apply Migrations

```bash
python manage.py migrate
```

---

## Create Superuser

```bash
python manage.py createsuperuser
```

---

## Run the Project

```bash
python manage.py runserver
```

Open:

```
http://127.0.0.1:8000/
```

Admin Panel:

```
http://127.0.0.1:8000/admin/
```

---

# 🎯 Usage

### User

- Browse available learning videos
- Search videos
- Watch courses
- Continue watching
- Bookmark important timestamps
- Switch between Light and Dark mode

### Admin

- Login to Django Admin
- Upload new videos
- Upload thumbnails
- Manage learning content

---

# 📦 Deployment

The application is deployed on **Render** using:

- Gunicorn
- WhiteNoise
- Static Files Collection
- SQLite Database (for demo purposes)

---

# 🔮 Future Enhancements

- User Authentication
- Student Profiles
- Course Categories
- Progress Tracking in Database
- Quiz Module
- Certificates
- Video Streaming Optimization
- PostgreSQL Support
- Cloud Media Storage (AWS S3 / Cloudinary)

---

# 👨‍💻 Author

**B. Surya Teja**

- Python Developer
- Django Developer
- AI & Web Development Enthusiast

GitHub:
https://github.com/SuryaTeja122/GVCC-learning-portal

---

# 📄 License

This project is developed for educational and portfolio purposes.

---

# ⭐ Acknowledgements

- Django
- Bootstrap
- Render
- WhiteNoise
- Gunicorn

---

If you found this project useful, consider giving it a ⭐ on GitHub.
