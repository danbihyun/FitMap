import pymysql
import os
from dotenv import load_dotenv
from urllib.parse import urlparse

load_dotenv()

def get_connection():
    # DATABASE_URL 형식 지원 (백엔드와 동일한 형식)
    database_url = os.getenv("DATABASE_URL")
    
    if database_url:
        # mysql://user:password@host:port/database 형식 파싱
        parsed = urlparse(database_url)
        host = parsed.hostname or "localhost"
        user = parsed.username or "root"
        password = parsed.password or "123456"
        database = parsed.path.lstrip("/") or "fitness_app"
        port = parsed.port or 3306
    else:
        # 개별 환경 변수 형식 (기존 방식)
        host = os.getenv("DB_HOST", "localhost")
        user = os.getenv("DB_USER", "root")
        password = os.getenv("DB_PASSWORD", "123456")
        database = os.getenv("DB_NAME", "fitness_app")
        port = int(os.getenv("DB_PORT", "3306"))
    
    return pymysql.connect(
        host=host,
        user=user,
        password=password,
        database=database,
        port=port,
        cursorclass=pymysql.cursors.DictCursor,
    )
