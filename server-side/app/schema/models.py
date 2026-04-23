from ..import database
from datetime import datetime

class User(database.Model):
    id = database.Column(database.Integer, primary_key=True)
    email = database.Column(database.String(255), unique=True, nullable=False)
    password = database.Column(database.String(255), nullable=False)
    role = database.Column(database.String(20), nullable=False)
    is_profile_complete = database.Column(database.Boolean, default=False)

    patient = database.relationship('Patient', backref='user', uselist=False)
    doctor = database.relationship('Doctor', backref='user', uselist=False)
    admin = database.relationship('Admin', backref='user', uselist=False)


class Patient(database.Model):
    id = database.Column(database.Integer, primary_key=True)
    user_id = database.Column(database.Integer, database.ForeignKey('user.id'), nullable=False)

    first_name = database.Column(database.String(255), nullable=False)
    middle_name = database.Column(database.String(255), nullable=True, default='N/A')
    last_name = database.Column(database.String(255), nullable=False)
    suffix = database.Column(database.String(255), nullable=True, default='N/A') 
    date_of_birth = database.Column(database.Date, nullable=False)
    gender = database.Column(database.String(10), nullable=False)
    contact_number = database.Column(database.String(15), nullable=False)
    height = database.Column(database.Numeric(5, 2), nullable=True)               
    blood_type = database.Column(database.String(5), nullable=True)
    known_allergies = database.Column(database.Text, nullable=True, default='None')
    emergency_contact_name = database.Column(database.String(255), nullable=True, default='None')
    emergency_contact_number = database.Column(database.String(15), nullable=True, default='None')


class Doctor(database.Model):
    id = database.Column(database.Integer, primary_key=True)
    user_id = database.Column(database.Integer, database.ForeignKey('user.id'), nullable=False)

    id_number = database.Column(database.String(255), nullable=False)
    first_name = database.Column(database.String(255), nullable=False)
    middle_name = database.Column(database.String(255), nullable=True, default='N/A')
    last_name = database.Column(database.String(255), nullable=False)
    gender = database.Column(database.String(10), nullable=False)
    date_of_birth = database.Column(database.Date, nullable=False)
    contact_number = database.Column(database.String(15), nullable=False)
    license_number = database.Column(database.String(50), unique=True, nullable=False)
    specialization = database.Column(database.String(255), nullable=False)
    department = database.Column(database.String(255), nullable=True)
    years_of_experience = database.Column(database.Integer, nullable=True)


class Admin(database.Model):
    id = database.Column(database.Integer, primary_key=True)
    user_id = database.Column(database.Integer, database.ForeignKey('user.id'), nullable=False)

    first_name = database.Column(database.String(255), nullable=False)
    last_name = database.Column(database.String(255), nullable=True, default='')


class PatientAppointment(database.Model):
    id = database.Column(database.Integer, primary_key=True)
    user_id = database.Column(database.Integer, database.ForeignKey('user.id'), nullable=False)
    full_name = database.Column(database.String(255), nullable=False)
    date_of_birth = database.Column(database.Date, nullable=False)
    doctor = database.Column(database.String(255), nullable=False)
    appointment_type = database.Column(database.String(255), nullable=False)
    reason_for_visit = database.Column(database.String(255), nullable=False)


class EHR(database.Model):
    id = database.Column(database.Integer, primary_key=True)

    patient_id = database.Column(database.Integer, database.ForeignKey('patient.id'), nullable=False)
    doctor_id = database.Column(database.Integer, database.ForeignKey('doctor.id'), nullable=False)
    appointment_id = database.Column(database.Integer, database.ForeignKey('patient_appointment.id'), nullable=False)

    date_of_visit = database.Column(database.Date, nullable=False)
    diagnosis = database.Column(database.Text, nullable=True)
    prescription = database.Column(database.Text, nullable=True)
    notes = database.Column(database.Text, nullable=True)
    follow_up_date = database.Column(database.Date, nullable=True)
    created_at = database.Column(database.DateTime, default=datetime.utcnow)