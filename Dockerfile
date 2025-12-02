# Gunakan base image Python 3.9 yang direkomendasikan
FROM python:3.9-slim

# Tetapkan environment variable
ENV PYTHONUNBUFFERED 1
# Sesuaikan 'TrainingTest.settings' dengan nama folder settings Anda
ENV DJANGO_SETTINGS_MODULE TrainingTest.settings 

# Buat dan pindah ke direktori kerja
WORKDIR /opt/services/djangoapp/src

# Install dependensi sistem yang mungkin dibutuhkan (misal: untuk pillow/opencv)
RUN apt-get update && apt-get install -y \
    build-essential \
    libpq-dev \
    gcc \
    --no-install-recommends \
    && rm -rf /var/lib/apt/lists/*

# Salin requirements.txt dan install dependencies Python
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Salin sisa kode proyek
COPY . .

# Kumpulkan file statis
RUN python manage.py collectstatic --noinput

# Tetapkan perintah untuk menjalankan Gunicorn
# Render akan menggunakan Gunicorn sebagai WSGI server
# CMD ["gunicorn", "--bind", "0.0.0.0:10000", "TrainingTest.wsgi"]
CMD ["gunicorn", "--bind", "0.0.0.0:10000", "TrainingTest.wsgi"]