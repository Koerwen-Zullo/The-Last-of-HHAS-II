from flask import Flask
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from flask_bcrypt import Bcrypt
from flask_jwt_extended import JWTManager

import os
from dotenv import load_dotenv

load_dotenv()

database = SQLAlchemy()
jwt = JWTManager()
bcrypt = Bcrypt()

def create_app():
    app = Flask(__name__)

    app.config["SQLALCHEMY_DATABASE_URI"] = os.getenv("SQLALCHEMY_DATABASE_URI")
    app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = os.getenv("SQLALCHEMY_TRACK_MODIFICATIONS")
    app.config["JWT_SECRET_KEY"] = os.getenv("JWT_SECRET_KEY")
    database.init_app(app)
    jwt.init_app(app)
    bcrypt.init_app(app)

    from sqlalchemy import event
    from sqlalchemy.engine import Engine
    import sqlite3

    @event.listens_for(Engine, "connect")
    def set_sqlite_pragma(dbapi_connection, connection_record):
        if isinstance(dbapi_connection, sqlite3.Connection):
            cursor = dbapi_connection.cursor()
            cursor.execute("PRAGMA foreign_keys=ON")
            cursor.close()

    from app.routes import auth

    app.register_blueprint(auth, url_prefix= "/api")

    CORS(
        app,
        supports_credentials=True,
        resources={r"/api/*": {"origins": ["http://localhost:3000"]}},
        allow_headers=["Content-Type", "Authorization"],
        methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"]
    )
    with app.app_context():
        database.create_all()
        #from .schema import User
        #admins = [
        #    {
        #        "email": "admin1@gmail.com",
        #        "password": "admin123",
        #        "role": "admin",
        #        "is_profile_complete": True
        #    },
        #    {
        #        "email": "admin2@gmail.com",
        #        "password": "admin123",
        #        "role": "admin",
        #        "is_profile_complete": True
        #    },
        #    {
        #        "email": "admin3@gmail.com",
        #        "password": "admin123",
        #        "role": "admin",
        #        "is_profile_complete": True
        #    },
        #    {
        #        "email": "admin4@gmail.com",
        #        "password": "admin123",
        #        "role": "admin",
        #        "is_profile_complete": True
        #    }
        #    ,{
        #        "email": "admin5@gmail.com",
        #        "password": "admin123",
        #        "role": "admin",
        #        "is_profile_complete": True
        #    }
        #]
#
        #for admin in admins:
        #    hashed_password = bcrypt.generate_password_hash(admin["password"]).decode('utf-8')
        #    new_admin = User(email=admin["email"], password=hashed_password, role=admin["role"], is_profile_complete=admin["is_profile_complete"])
        #    print(new_admin)
        #    database.session.add(new_admin)
        #    database.session.commit()
#
#
        #from .schema import Admin    
        #admin_infos = [
        #    {
        #        "id": 1,
        #        "user_id": 1,
        #        "first_name": "John",
        #        "last_name": "Doe"
        #    },
        #    {
        #        "id": 2,
        #        "user_id": 2,
        #        "first_name": "Jane",
        #        "last_name": "Doe"
        #    },
        #    {
        #        "id": 3,
        #        "user_id": 3,
        #        "first_name": "John",
        #        "last_name": "Doe"
        #    },
        #    {
        #        "id": 4,
        #        "user_id": 4,
        #        "first_name": "Jane",
        #        "last_name": "Doe"
        #    },
        #    {
        #        "id": 5,
        #        "user_id": 5,
        #        "first_name": "John",
        #        "last_name": "Doe"
        #    }
        #]
        #for admin_info in admin_infos:
        #    new_admin_info = Admin(**admin_info)
        #    database.session.add(new_admin_info)
#
        #from .schema import Doctor
#
        #doctors = [
        #    {
        #    "email": "doctor1@gmail.com",
        #    "password": "doctor123",
        #    "role": "doctor"
        #    },
        #    {
        #    "email": "doctor2@gmail.com",
        #    "password": "doctor123",
        #    "role": "doctor"
        #    },
        #    {
        #    "email": "doctor3@gmail.com",
        #    "password": "doctor123",
        #    "role": "doctor"
        #    },
        #    {
        #    "email": "doctor4@gmail.com",
        #    "password": "doctor123",
        #    "role": "doctor"
        #    },
        #    {
        #    "email": "doctor5@gmail.com",
        #    "password": "doctor123",
        #    "role": "doctor"
        #    }
        #]
#
        #for doctor in doctors:
        #    hashed_password = bcrypt.generate_password_hash(doctor["password"]).decode('utf-8')
        #    new_doctor = User(email=doctor["email"], password=hashed_password, role=doctor["role"])
        #    database.session.add(new_doctor)
        #
        #from datetime import datetime
        #doctor_infos = [
        #    {
        #        "id": 1,
        #        "user_id": 6,
        #        "id_number": 1111,
        #        "first_name": "John",
        #        "middle_name": "Doe",
        #        "last_name": "Smith",
        #        "gender": "Male",
        #        "date_of_birth": datetime.now().strftime("%Y-%m-%d"),
        #        "contact_number": "1234567890",
        #        "license_number": "MD1111",
        #        "specialization": "Cardiology",
        #        "department": "Internal Medicine",
        #        "years_of_experience": 10
        #    },
        #    {
        #        "id": 2,
        #        "user_id": 7,
        #        "id_number": 2222,
        #        "first_name": "Jane",
        #        "middle_name": "Doe",
        #        "last_name": "Johnson",
        #        "gender": "Female",
        #        "date_of_birth": datetime.now().strftime("%Y-%m-%d"),
        #        "contact_number": "9876543210",
        #        "license_number": "MD2222",
        #        "specialization": "Pediatrics",
        #        "department": "Pediatrics",
        #        "years_of_experience": 8
        #    },
        #    {
        #        "id": 3,
        #        "user_id": 8,
        #        "id_number": 3333,
        #        "first_name": "John",
        #        "middle_name": "Doe",
        #        "last_name": "Smith",
        #        "gender": "Male",
        #        "date_of_birth": datetime.now().strftime("%Y-%m-%d"),
        #        "contact_number": "1234567890",
        #        "license_number": "MD3333",
        #        "specialization": "Neurology",
        #        "department": "Neurology",
        #        "years_of_experience": 10
        #    },
        #    {
        #        "id": 4,
        #        "user_id": 9,
        #        "id_number": 4444,
        #        "first_name": "Jane",
        #        "middle_name": "Doe",
        #        "last_name": "Johnson",
        #        "gender": "Female",
        #        "date_of_birth": datetime.now().strftime("%Y-%m-%d"),
        #        "contact_number": "9876543210",
        #        "license_number": "MD4444",
        #        "specialization": "Orthopedics",
        #        "department": "Orthopedics",
        #        "years_of_experience": 8
        #    },
        #    {
        #        "id": 5,
        #        "user_id": 10,
        #        "id_number": 5555,
        #        "first_name": "John",
        #        "middle_name": "Doe",
        #        "last_name": "Smith",
        #        "gender": "Male",
        #        "date_of_birth": datetime.now().strftime("%Y-%m-%d"),
        #        "contact_number": "1234567890",
        #        "license_number": "MD5555",
        #        "specialization": "Gynecology",
        #        "department": "Gynecology",
        #        "years_of_experience": 10
        #    }
        #]
        #from datetime import date
        #for doctor_info in doctor_infos:
        #    year, month, day = map(int, doctor_info["date_of_birth"].split("-"))
        #    doctor_info["date_of_birth"] = date(year, month, day)
        #    new_doctor_info = Doctor(**doctor_info)
        #    database.session.add(new_doctor_info)
#
        #database.session.commit()
    
    return app