import os
import sys

# Tambahkan direktori root proyek (PORTFO) ke Python path
# Ini memungkinkan Python menemukan folder TrainingTest dan settings.py
sys.path.append(os.path.join(os.path.dirname(__file__), '..'))

from django.core.wsgi import get_wsgi_application

# Ganti 'TrainingTest.settings' sesuai dengan lokasi file settings.py Anda
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'TrainingTest.settings')

application = get_wsgi_application()