from ..import database
from datetime import datetime

class User(database.Model):
    id = database.Column(database.Integer, primary_key=True)
    email = database.Column(database.String(255), unique=True, nullable=False)
    password = database.Column(database.String(255), nullable=False)
    role = database.Column(database.String(20), nullable=False)
    is_profile_complete = database.Column(database.Boolean, default=False)

    patient = database.relationship('Patient', backref='user', uselist=False, cascade="all, delete-orphan", passive_deletes=True)
    doctor = database.relationship('Doctor', backref='user', uselist=False, cascade="all, delete-orphan", passive_deletes=True)
    admin = database.relationship('Admin', backref='user', uselist=False, cascade="all, delete-orphan", passive_deletes=True)
    appointments = database.relationship('PatientAppointment', backref='user', cascade="all, delete-orphan", passive_deletes=True)

class Patient(database.Model):
    id = database.Column(database.Integer, primary_key=True)
    user_id = database.Column(database.Integer, database.ForeignKey('user.id', ondelete='CASCADE'), nullable=False)

    first_name = database.Column(database.String(255), nullable=False)
    middle_name = database.Column(database.String(255), nullable=True, default='N/A')
    last_name = database.Column(database.String(255), nullable=False)
    full_name = database.Column(database.String(255), nullable=False)
    suffix = database.Column(database.String(255), nullable=True, default='N/A') 
    date_of_birth = database.Column(database.Date, nullable=False)
    age = database.Column(database.String(5), nullable=False)
    sex = database.Column(database.String(10), nullable=False)
    civil_status = database.Column(database.String(50), nullable=False)
    nationality = database.Column(database.String(50), nullable=False)
    religion = database.Column(database.String(50), nullable=False)
    mobile_number = database.Column(database.String(15), nullable=False)
    email_address = database.Column(database.String(255), nullable=False)
    address = database.Column(database.String(255), nullable=False)              
    blood_type = database.Column(database.String(5), nullable=True)
    height = database.Column(database.Numeric(5, 2), nullable=True)
    weight = database.Column(database.Numeric(5, 2), nullable=True)
    pwd_or_senior_citizen = database.Column(database.String(255), default='N/A')
    known_allergies = database.Column(database.Text, nullable=True, default='None')
    medical_conditions = database.Column(database.Text, nullable=True, default='None')
    emergency_contact_name = database.Column(database.String(255), nullable=True, default='None')
    emergency_contact_number = database.Column(database.String(15), nullable=True, default='None')
    emergency_contact_relationship = database.Column(database.String(50), nullable=True, default='None')
    emergency_contact_landline_number = database.Column(database.String(10), nullable=True, default='None')


class Doctor(database.Model):
    id = database.Column(database.Integer, primary_key=True)
    user_id = database.Column(database.Integer, database.ForeignKey('user.id', ondelete='CASCADE'), nullable=False)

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

    @property
    def full_name(self):
        if self.middle_name and self.middle_name != 'N/A':
            return f"{self.first_name} {self.middle_name} {self.last_name}"
        return f"{self.first_name} {self.last_name}"
    
    records = database.relationship('PatientRecord', backref='doctor_ref', cascade="all, delete-orphan", passive_deletes=True)
    ehrs = database.relationship('EHR', back_populates='doctor', cascade="all, delete-orphan", passive_deletes=True)


class Admin(database.Model):
    id = database.Column(database.Integer, primary_key=True)
    user_id = database.Column(database.Integer, database.ForeignKey('user.id'), nullable=False)

    first_name = database.Column(database.String(255), nullable=False)
    last_name = database.Column(database.String(255), nullable=True, default='')

    


class PatientAppointment(database.Model):
    id = database.Column(database.Integer, primary_key=True)
    user_id = database.Column(database.Integer, database.ForeignKey('user.id'), nullable=False)
    full_name = database.Column(database.String(255), nullable=False)
    appointment_date = database.Column(database.Date, nullable=False)
    date_of_birth = database.Column(database.Date, nullable=False)
    doctor_id = database.Column(database.Integer, nullable=False)
    appointment_type = database.Column(database.String(255), nullable=False)
    reason_for_visit = database.Column(database.String(255), nullable=False)

    records = database.relationship(
        'PatientRecord',
        cascade="all, delete-orphan",
        backref="appointment_ref"
    )

    ehrs = database.relationship(
        'EHR',
        cascade="all, delete-orphan",
        back_populates="appointment"
    )

class PatientRecord(database.Model):
    __table_args__ = {'extend_existing': True}
    __mapper_args__ = {"confirm_deleted_rows": False}

    id = database.Column(database.Integer, primary_key=True)
    patient_id = database.Column(database.Integer, database.ForeignKey('patient.id', ondelete='CASCADE'), nullable=False)
    doctor_id = database.Column(database.Integer, database.ForeignKey('doctor.id', ondelete='CASCADE'), nullable=False)
    appointment_id = database.Column(database.Integer, database.ForeignKey('patient_appointment.id', ondelete='CASCADE'), nullable=False)

    date_of_visit = database.Column(database.Date, nullable=False)
    appointment_status = database.Column(database.String(255), nullable=False)
    blood_pressure = database.Column(database.String(255), nullable=True)
    heart_rate = database.Column(database.String(255), nullable=True)
    temperature = database.Column(database.String(255), nullable=True)
    weight = database.Column(database.String(255), nullable=True)
    height = database.Column(database.String(255), nullable=True)
    diagnosis = database.Column(database.Text, nullable=True)
    prescription = database.Column(database.Text, nullable=True)
    follow_up_date = database.Column(database.Date, nullable=True)
    created_at = database.Column(database.DateTime, default=datetime.utcnow)    

class EHR(database.Model):

    __table_args__ = {'extend_existing': True}
    __mapper_args__ = {"confirm_deleted_rows": False}
    
    id = database.Column(database.Integer, primary_key=True)

    patient_id = database.Column(database.Integer, database.ForeignKey('patient.id', ondelete='CASCADE'), nullable=False)
    doctor_id = database.Column(database.Integer, database.ForeignKey('doctor.id', ondelete='CASCADE'), nullable=False)
    appointment_id = database.Column(database.Integer, database.ForeignKey('patient_appointment.id', ondelete='CASCADE'), nullable=False)

    date_of_visit = database.Column(database.Date, nullable=False)
    diagnosis = database.Column(database.Text, nullable=True)
    prescription = database.Column(database.Text, nullable=True)
    notes = database.Column(database.Text, nullable=True)
    follow_up_date = database.Column(database.Date, nullable=True)
    created_at = database.Column(database.DateTime, default=datetime.utcnow)

    patient = database.relationship(
        'Patient',
        backref='patient_ehrs'
    )

    doctor = database.relationship(
    'Doctor',
    back_populates='ehrs'
    )

    appointment = database.relationship(
        'PatientAppointment',
        back_populates='ehrs'
    )

