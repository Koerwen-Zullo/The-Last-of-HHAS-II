from ..import database

class User(database.Model):
    id = database.Column(database.Integer, primary_key=True)
    email = database.Column(database.String(255), unique=True, nullable=False)
    password = database.Column(database.String(255), nullable=False)
    role = database.Column(database.String(20), nullable=False)  # 'patient', 'doctor', 'admin'
    is_profile_complete = database.Column(database.Boolean, default=False)

    # Relationships
    patient = database.relationship('Patient', backref='user', uselist=False)
    doctor = database.relationship('Doctor', backref='user', uselist=False)
    admin = database.relationship('Admin', backref='user', uselist=False)


class Patient(database.Model):
    id = database.Column(database.Integer, primary_key=True)
    user_id = database.Column(database.Integer, database.ForeignKey('user.id'), nullable=False)

    first_name = database.Column(database.String(255), nullable=False)
    middle_name = database.Column(database.String(255), nullable=True, default='N/A')
    last_name = database.Column(database.String(255), nullable=False)
    date_of_birth = database.Column(database.Date, nullable=False)
    gender = database.Column(database.String(10), nullable=False)
    contact_number = database.Column(database.String(15), nullable=False)
    blood_type = database.Column(database.String(5), nullable=True)
    known_allergies = database.Column(database.Text, nullable=True, default='None')
    emergency_contact_name = database.Column(database.String(255), default='None')
    emergency_contact_number = database.Column(database.String(15), default='None')


class Doctor(database.Model):
    id = database.Column(database.Integer, primary_key=True)
    user_id = database.Column(database.Integer, database.ForeignKey('user.id'), nullable=False)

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