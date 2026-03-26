from celery import Celery
import os
from dotenv import load_dotenv

load_dotenv()

redis_url = os.getenv("CELERY_BROKER_URL", "redis://localhost:6379/0")

app = Celery(
    'data_pipeline',
    broker=redis_url,
    backend=redis_url,
    include=['src.tasks']
)

app.conf.update(
    result_expires=3600,
)

if __name__ == '__main__':
    app.start()
