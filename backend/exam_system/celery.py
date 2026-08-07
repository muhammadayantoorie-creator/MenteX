import os
from celery import Celery

# Set default Django settings module for celery command-line program
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'exam_system.settings')

app = Celery('exam_system')

# Read config from Django settings, using a CELERY_ namespace
app.config_from_object('django.conf:settings', namespace='CELERY')

# Load task modules from all registered Django app configs
app.autodiscover_tasks()

@app.task(bind=True, ignore_result=True)
def debug_task(self):
    print(f'Request: {self.request!r}')
