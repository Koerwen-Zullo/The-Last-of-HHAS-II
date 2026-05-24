from flask import Blueprint, request, jsonify
from flask_jwt_extended import create_access_token, get_jwt_identity, jwt_required
from app import database, bcrypt, mail
from ..schema import User, Patient, Doctor, Admin, PatientAppointment, PatientRecord
from email_validator import validate_email, EmailNotValidError

auth = Blueprint('auth', __name__)


def _format_date(date_value):
    if not date_value:
        return None
    return date_value.strftime('%b %d, %Y')

@auth.route('/register', methods=['POST'])
def register_patient():
    data = request.get_json()
    email = data.get('email')
    password = data.get('password')
    
    if not email or not password:
        return jsonify({
            'message': 'Missing required fields'
            }), 400
    
    # Check if user exists
    if User.query.filter_by(email=email).first():
        return jsonify({
            'message': 'Email already registered'
            }), 409
    
    # Hash password
    hashed_password = bcrypt.generate_password_hash(password).decode('utf-8')
    
    # Create user
    new_user = User(
        email=email, 
        password=hashed_password, 
        role="patient",
        is_profile_complete = False
    )
    
    database.session.add(new_user)
    database.session.flush()

    from datetime import datetime
    default_patient = Patient(
        user_id=new_user.id,

        first_name='',
        middle_name='N/A',
        last_name='',

        suffix='N/A',

        date_of_birth=datetime.utcnow().date(),

        age='0',
        sex='',
        civil_status='',
        nationality='',
        religion='',

        mobile_number='',
        email_address=email,
        address='',

        blood_type='',
        height=None,
        weight=None,

        pwd_or_senior_citizen='N/A',

        known_allergies='None',
        medical_conditions='None',

        emergency_contact_name='None',
        emergency_contact_number='None',
        emergency_contact_relationship='None',
        emergency_contact_landline_number='None'
    )

    database.session.add(default_patient)

    database.session.commit()
    
    return jsonify({
        'status' :"success",
        'message': 'Registered user successfully!',
        'user_id' : new_user.id,
        'is_profile_complete': new_user.is_profile_complete
        }), 201

@auth.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    email = data.get('email')
    password = data.get('password')

    user = User.query.filter_by(email=email).first()
    
    if not user or not bcrypt.check_password_hash(user.password, password):
        return jsonify({
            'status': 'error',
            'message': 'Invalid email or password.'
        }), 400
    
    token = create_access_token(identity=str(user.id))

    return jsonify({
        'status' : 'success',
        'message' : 'Login successful!',
        'token' : token,
        'role' : user.role,
        'user_id' : user.id
    }), 200


@auth.route('/me', methods=['GET'])
@jwt_required()
def me():
    user_id = int(get_jwt_identity())
    user = User.query.get(user_id)

    return jsonify({
        "id": user.id,
        "email": user.email,
        "role": user.role
    })
@auth.route('/patient-information', methods=['POST'])
def patient_information():
    data = request.get_json()

    user_id = data.get('user_id')

    patient = Patient.query.filter_by(user_id=user_id).first()

    # If not found, optionally create new
    if not patient:
        patient = Patient(user_id=user_id)
        database.session.add(patient)

    patient.first_name = data.get('first_name')
    patient.last_name = data.get('last_name')

    dob_str = data.get('date_of_birth')
    if dob_str:
        from datetime import datetime
        patient.date_of_birth = datetime.strptime(dob_str, '%Y-%m-%d').date()

    patient.age = data.get('age')
    patient.sex = data.get('sex')
    patient.civil_status = data.get('civil_status')
    patient.nationality = data.get('nationality')
    patient.religion = data.get('religion')
    patient.mobile_number = data.get('mobile_number')
    patient.email_address = data.get('email_address')
    patient.address = data.get('address')

    patient.middle_name = data.get('middle_name', 'N/A')
    patient.suffix = data.get('suffix', 'N/A')

    patient.blood_type = data.get('blood_type')
    patient.height = data.get('height')
    patient.weight = data.get('weight')

    patient.pwd_or_senior_citizen = data.get('pwd_or_senior_citizen', 'N/A')

    patient.known_allergies = data.get('known_allergies', 'None')
    patient.medical_conditions = data.get('medical_conditions', 'None')

    patient.emergency_contact_name = data.get('emergency_contact_name', 'None')
    patient.emergency_contact_number = data.get('emergency_contact_number', 'None')
    patient.emergency_contact_relationship = data.get('emergency_contact_relationship', 'None')
    patient.emergency_contact_landline_number = data.get('emergency_contact_landline_number', 'None')

    user = User.query.get(user_id)
    if user:
        user.is_profile_complete = True

    database.session.commit()

    return jsonify({
        'status': 'success',
        'message': 'Profile updated successfully',
        'is_profile_complete': True
    }), 200

@auth.route('/patient/patient-booking', methods=['POST'])
def patient_booking():
    data = request.get_json()

    user_id = data.get('user_id')
    full_name = data.get('full_name')
    appointment_date = data.get('appointment_date')
    date_of_birth = data.get('date_of_birth')
    doctor_id = data.get('doctor_id')
    appointment_type = data.get('appointment_type')
    reason_for_visit = data.get('reason_for_visit')

    required = [user_id, full_name, appointment_date, date_of_birth, 
                doctor_id, appointment_type]
    
    if not all(required):
        return jsonify({
            'status' : 'error',
            'message' : "not all required fields have been filled out"
        }), 404

    from datetime import datetime
    date_of_birth = datetime.strptime(date_of_birth, "%Y-%m-%d").date()
    appointment_date = datetime.strptime(appointment_date, "%Y-%m-%d").date()

    new_appointment = PatientAppointment(
        user_id=user_id,
        full_name=full_name,
        appointment_date=appointment_date,
        date_of_birth=date_of_birth,
        doctor_id=doctor_id,
        appointment_type=appointment_type,
        reason_for_visit=reason_for_visit
    )

    database.session.add(new_appointment)

    database.session.commit()

    return jsonify({
        'status' : 'success',
        'message' : "Appointment successfully created!"
    }), 200

@auth.route('/admin/register-doctor', methods=["POST"])
def register_doctor():
    data = request.get_json()
    
    email = data.get('email')
    password = data.get('password')
    
    # 1. Check if fields are missing first
    if not email or not password:
        return jsonify({
            'message': 'Missing required fields'
        }), 400

    # 2. Validate email syntax and deliverability
    try:
        valid = validate_email(email)
        normalized_email = valid.email  # Use the cleaned/normalized version
    except EmailNotValidError as e:
        return jsonify({
            'status': 'invalid',
            'message': f'Invalid email address: {str(e)}'
        }), 400
    
    # 3. Check if user already exists
    if User.query.filter_by(email=normalized_email).first():
        return jsonify({
            'message': 'Email already registered'
        }), 409
    
    # 4. Hash password
    hashed_password = bcrypt.generate_password_hash(password).decode('utf-8')
    
    # 5. Create and save user
    new_doctor = User(
        email=normalized_email, 
        password=hashed_password, 
        role="doctor",
        is_profile_complete=False
    )
    
    database.session.add(new_doctor)
    database.session.commit()
    
    # 6. Return successful registration response
    return jsonify({
        'status': "success",
        'message': 'Registered user successfully!',
        'user_id': new_doctor.id,
        'role': new_doctor.role,
        'is_profile_complete': new_doctor.is_profile_complete
    }), 201


@auth.route('/admin/doctor-information', methods=['POST'])
def doctor_information():
    data = request.get_json()

    user_id = User.query.filter_by(role="doctor").order_by(User.id.desc()).first().id
    first_name = data.get('first_name')
    middle_name = data.get('middle_name', 'N/A')
    last_name = data.get('last_name')
    gender = data.get('gender')
    date_of_birth = data.get('date_of_birth')
    contact_number = data.get('contact_number')
    license_number = data.get('license_number')
    specialization = data.get('specialization')
    department = data.get('department', 'N/A')
    years_of_experience = data.get('years_of_experience', 'N/A')

    if not first_name or not last_name or not gender or not date_of_birth or not contact_number or not license_number or not specialization or not department or not years_of_experience:
        return jsonify({
            'status' : 'error',
            'message' : "Missing required fields"
        }), 400
    
    from datetime import datetime
    date_of_birth = datetime.strptime(date_of_birth, '%Y-%m-%d').date()

    doctor_information = Doctor(
        user_id = user_id,
        first_name = first_name,
        middle_name = middle_name,
        last_name = last_name,
        gender = gender,
        date_of_birth = date_of_birth,
        contact_number = contact_number,
        license_number = license_number,
        specialization = specialization,
        department = department,
        years_of_experience = years_of_experience
    )

    database.session.add(doctor_information)

    user = User.query.get(user_id)
    user.is_profile_complete = True

    database.session.commit()

    return jsonify({
        'status' : 'successful',
        'message' : 'filled out information successfully!'
    }), 202
    
@auth.route('/get-doctors', methods=['GET'])
def get_doctors():
    
    doctors = Doctor.query.all()

    output = []
    for doctor in doctors:
        user = User.query.get(doctor.user_id)
        output.append({
            "id": doctor.id,
            "name": doctor.full_name,
            "specialization": doctor.specialization,
            "email": user.email,
            "contact_number": doctor.contact_number,

        })
    return jsonify({
        'status' : 'success', 
        'doctors' : output
        })

@auth.route('/admin/register-admin', methods=['POST'])
def register_admin():
    data = request.get_json()

    admin_email = data.get('email')
    admin_password = data.get('password')

    if not admin_email or not admin_password:
        return jsonify({
            'status' : 'error',
            'message' : 'Missing required fields'
        }), 400
    
    # 1. Validate email syntax and deliverability
    try:
        valid = validate_email(admin_email)
        normalized_email = valid.email
    except EmailNotValidError as e:
        return jsonify({
            'status': 'error',
            'message': f'Invalid email address: {str(e)}'
        }), 400
    
    # 2. Check for duplicate using normalized email
    if User.query.filter_by(email=normalized_email).first():
        return jsonify({
            'status' : 'error',
            'message' : 'Email already registered'
        }), 409
    
    hashed_password = bcrypt.generate_password_hash(admin_password).decode('utf-8')
    new_admin = User(
        email = normalized_email,
        password = hashed_password,
        role = 'admin',
        is_profile_complete = False
    )

    database.session.add(new_admin)
    database.session.commit()

    return jsonify({
        'status' : 'success',
        'message' : 'Registered admin successfully!',
        'user_id' : new_admin.id,
        'role' : new_admin.role,
        'is_profile_complete': new_admin.is_profile_complete
    }), 201


@auth.route('/admin/admin-information', methods=['POST'])
def admin_information():
    data = request.get_json()

    user_id = data.get('user_id')
    first_name = data.get('first_name')
    last_name = data.get('last_name')

    # 1. Critical Fix: Prevent app from crashing if user_id is missing or invalid
    if not user_id:
        return jsonify({
            'status': 'error',
            'message': 'Missing user ID'
        }), 400
        
    user = User.query.get(user_id)
    if not user:
        return jsonify({
            'status': 'error',
            'message': 'User account not found'
        }), 404

    if not first_name:
        return jsonify({
            'status' : 'error',
            'message' : 'Must require at least first name'
        }), 400
    
    admin_information = Admin(
        user_id = user_id,
        first_name = first_name,
        last_name = last_name
    )

    database.session.add(admin_information)
    
    # 2. Safely mark profile complete
    user.is_profile_complete = True 
    database.session.commit()
    
    return jsonify({
        'status' : 'success',
        'message' : 'Filled out admin information successfully.'
    }), 202


@auth.route('/admin/admins', methods=['GET'])
def get_admins():
    # 1. Performance Fix: Join models to avoid N+1 query database lag
    admins = (
        database.session.query(Admin, User)
        .join(User, Admin.user_id == User.id)
        .order_by(Admin.id.desc())
        .all()
    )

    output = []
    for admin, user in admins:
        output.append({
            'id': admin.id,
            'name': f"{admin.first_name} {admin.last_name}".strip(),
            'email': user.email,
            'joinedOn': None
        })

    return jsonify(output), 200



@auth.route('/admin/dashboard-summary', methods=['GET'])
def admin_dashboard_summary():
    # Returns aggregate metrics and recent activity for the Admin Overview dashboard.
    doctor_count = Doctor.query.count()
    admin_count = Admin.query.count()
    appointment_count = PatientAppointment.query.count()
    active_users = User.query.count()

    recent_doctors_rows = Doctor.query.order_by(Doctor.id.desc()).limit(5).all()
    recent_admin_rows = Admin.query.order_by(Admin.id.desc()).limit(5).all()

    recent_doctors = []
    for doctor in recent_doctors_rows:
        user = User.query.get(doctor.user_id)
        recent_doctors.append({
            'id': doctor.id,
            'name': doctor.full_name,
            'specialty': doctor.specialization,
            'email': user.email if user else None,
            'date': _format_date(doctor.date_of_birth)
        })

    recent_admins = []
    for admin in recent_admin_rows:
        user = User.query.get(admin.user_id)
        recent_admins.append({
            'id': admin.id,
            'name': f"{admin.first_name} {admin.last_name}".strip(),
            'email': user.email if user else None,
            'date': None
        })

    # Demo trend series for chart rendering on the frontend.
    registrations = [
        {'date': 'May 22', 'doctors': 3, 'admins': 1},
        {'date': 'May 23', 'doctors': 4, 'admins': 2},
        {'date': 'May 24', 'doctors': 6, 'admins': 2},
        {'date': 'May 25', 'doctors': 5, 'admins': 3},
        {'date': 'May 26', 'doctors': 7, 'admins': 4},
        {'date': 'May 27', 'doctors': 8, 'admins': 3},
        {'date': 'May 28', 'doctors': 9, 'admins': 4},
    ]

    # Payload grouped by dashboard widgets: summary cards, donut/chart data, and recent tables.
    return jsonify({
        'stats': {
            'totalDoctors': doctor_count,
            'totalAdmins': admin_count,
            'appointmentsThisWeek': appointment_count,
            'activeUsers': active_users,
        },
        'doctorOverview': {
            'active': doctor_count,
            'inactive': 0,
            'pending': 0,
            'total': doctor_count,
        },
        'registrations': registrations,
        'recentDoctors': recent_doctors,
        'recentAdmins': recent_admins,
    }), 200

@auth.route('/load-patient-appointments', methods=['GET'])
@jwt_required()
def patient_appointments():
    current_user_id = int(get_jwt_identity())

    doctor = Doctor.query.filter_by(user_id=current_user_id).first()

    if not doctor:
        return jsonify({
            "status": "error",
            "message": "Doctor not found"
        }), 404

    # all appointments for this doctor
    patient_appointments = PatientAppointment.query.filter_by(
        doctor_id=doctor.id
    ).all()

    # all records for this doctor
    patient_records = PatientRecord.query.filter_by(
        doctor_id=doctor.id
    ).all()

    # collect appointment IDs that are already approved
    approved_appointment_ids = {
        record.appointment_id
        for record in patient_records
        if record.appointment_status == "Approved"
    }

    # filter out approved appointments
    appointments = [
        {
            "id": appointment.id,
            "user_id": appointment.user_id,
            "full_name": appointment.full_name,
            "appointment_date": appointment.appointment_date.isoformat(),
            "date_of_birth": appointment.date_of_birth.isoformat(),
            "doctor_id": appointment.doctor_id,
            "appointment_type": appointment.appointment_type,
            "reason_for_visit": appointment.reason_for_visit
        }
        for appointment in patient_appointments
        if appointment.id not in approved_appointment_ids
    ]

    return jsonify({
        "status": "success",
        "appointments": appointments
    }), 200

@auth.route('/load-patient-appointments-approved', methods=['GET'])
@jwt_required()
def patient_appointments_approved():
    current_user_id = int(get_jwt_identity())

    doctor = Doctor.query.filter_by(user_id=current_user_id).first()

    if not doctor:
        return jsonify({
            "status": "error",
            "message": "Doctor not found"
        }), 404

    # ONLY approved records
    patient_records = PatientRecord.query.filter_by(
        doctor_id=doctor.id,
        appointment_status="Approved"
        ).all()
    connected_patient_appointments = PatientAppointment.query.filter_by(
    doctor_id=doctor.id
        ).all()

    appointment_map = {
        appt.id: appt
        for appt in connected_patient_appointments
    }
    appointments = [
    {
        "full_name": appointment_map[record.appointment_id].full_name if record.appointment_id in appointment_map else None,
        "appointment_type": appointment_map[record.appointment_id].appointment_type if record.appointment_id in appointment_map else None,
        "appointment_status": record.appointment_status,
        "date_of_visit": record.date_of_visit.isoformat() if record.date_of_visit else None,
    }
    for record in patient_records
    ]

    return jsonify({
        "status": "success",
        "appointments": appointments
    }), 200

@auth.route('/patient-appointment/<int:id>', methods=['GET'])
@jwt_required()
def get_patient_appointment(id):
    patient_appointment = PatientAppointment.query.filter_by(id=id).first()

    if not patient_appointment:
        return jsonify({
            "status": "error",
            "message": "Patient appointment not found"
        }), 404

    return jsonify({
        "id": patient_appointment.id,
        "user_id": patient_appointment.user_id,
        "full_name": patient_appointment.full_name,
        "appointment_date": patient_appointment.appointment_date.isoformat(),
        "date_of_birth": patient_appointment.date_of_birth.isoformat(),
        "doctor_id": patient_appointment.doctor_id,
        "appointment_type": patient_appointment.appointment_type,
        "reason_for_visit": patient_appointment.reason_for_visit
    }), 200

@auth.route('/approve-appointment/<int:id>', methods=['POST'])
@jwt_required()
def create_appointment_record(id):
    from datetime import datetime
    try:
        current_user_id = int(get_jwt_identity())

        doctor = Doctor.query.filter_by(
            user_id=current_user_id
        ).first()

        if not doctor:
            return jsonify({
                'status': 'error',
                'message': 'Doctor not found'
            }), 404

        patient_appointment = PatientAppointment.query.filter_by(
            doctor_id=doctor.id,
            id=id
        ).first()

        if not patient_appointment:
            return jsonify({
                'status': 'error',
                'message': 'Appointment not found'
            }), 404

        patient = Patient.query.filter_by(
            user_id=patient_appointment.user_id
        ).first()
        if not patient:
            return jsonify({
                'status': 'error',
                'message': 'Patient not found'
            }), 404

        data = request.get_json()

        new_patient_record = PatientRecord(
            patient_id=patient.id,
            doctor_id=doctor.id,
            appointment_id=patient_appointment.id,

            date_of_visit = datetime.strptime(data.get('date_of_visit'),"%Y-%m-%d").date(),
            appointment_status= "Approved",
            blood_pressure=data.get('blood_pressure'),
            heart_rate=data.get('heart_rate'),
            temperature=data.get('temperature'),
            weight=data.get('weight'),
            height=data.get('height'),

            diagnosis=data.get('diagnosis'),
            prescription=data.get('prescription'),

            follow_up_date=datetime.strptime(data.get('follow_up_date'),"%Y-%m-%d").date() if data.get('follow_up_date') else None,
        )

        database.session.add(new_patient_record)

        database.session.commit()

        return jsonify({
            'status': 'success',
            'message': 'Patient record created successfully'
        }), 201

    except Exception as e:
        database.session.rollback()

        return jsonify({
            'status': 'error',
            'message': str(e)
        }), 500
    
@auth.route('/load-admins', methods=['GET'])
def load_admins():
    admins = Admin.query.all()
    admin_list = []
    admin_emails = User.query.filter(User.id.in_([admin.user_id for admin in admins])).all()

    for admin in admins:
        admin_list.append({
            "id": admin.id,
            "user_id": admin.user_id,
            "first_name": admin.first_name,
            "last_name": admin.last_name,
            "email": next((user.email for user in admin_emails if user.id == admin.user_id), None)
        })

    return jsonify({
        'status': 'success',
        'admins': admin_list
    }), 200
@auth.route('/admin/delete-doctor/<int:id>', methods=['DELETE'])
@jwt_required()
def delete_doctor(id):
    try:
        current_user_id = int(get_jwt_identity())
        admin = Admin.query.filter_by(user_id=current_user_id).first()

        if not admin:
            return jsonify({
                'status': 'error',
                'message': 'Unuthorized access'
            }), 401
        
        doctor = Doctor.query.filter_by(id=id).first()
        if not doctor:
            return jsonify({
            'status': 'error', 
            'message': 'Doctor profile not found'
            }), 404
        
        delete_doctor = User.query.get(doctor.user_id)
        if not delete_doctor:
            return jsonify({
            'status': 'error',
            'message': 'Doctor not found'
              }), 404
        
        database.session.delete(delete_doctor)
        database.session.commit()
        return jsonify({
            'status': 'success',
            'message': 'Doctor deleted successfully'
            }), 200
    
    except Exception as e:
        database.session.rollback()
        return jsonify({"error": str(e)}), 500

@auth.route('/admin/delete-admin/<int:id>', methods=['DELETE'])
@jwt_required()
def delete_admin(id):
    try:
        current_user_id = int(get_jwt_identity())
        authenticate_admin = Admin.query.filter_by(user_id=current_user_id).first()

        if not authenticate_admin:
            return jsonify({
                'status': 'error',
                'message': 'Unuthorized access'
            }), 401
        
        admin = Admin.query.filter_by(id=id).first()
        if not admin:
            return jsonify({
            'status': 'error', 
            'message': 'Admin profile not found'
            }), 404
        
        delete_admin = User.query.get(admin.user_id)
        if not delete_admin:
            return jsonify({
            'status': 'error',
            'message': 'Admin not found'
              }), 404

        if admin == authenticate_admin:
            return jsonify({
                'status': 'error',
                'message': 'Cannot delete yourself'
            }), 400
        
        database.session.delete(delete_admin)
        database.session.commit()
        return jsonify({
            'status': 'success',
            'message': 'Admin deleted successfully'
            }), 200
    
    except Exception as e:
        database.session.rollback()
        return jsonify({"error": str(e)}), 500


temp_otp_store = {}

@auth.route('/get-otp', methods=['POST'])
def get_otp():
    data = request.get_json()
    email = data.get('email')

    if not email:
        return jsonify({
            'status': 'error',
            'message': 'Email is required'
        }), 400

    verify_email_existence = User.query.filter_by(email=email).first()
    if not verify_email_existence:
        return jsonify({
            'status': 'error',
            'message': 'Email does not exist'
        }), 404
    
    import pyotp
    import random
    from datetime import datetime, timedelta

    otp = str(random.randint(100000, 999999))
    expiry = datetime.utcnow() + timedelta(minutes=10)

    temp_otp_store[email] = {'otp': otp, 'expiry': expiry}
    
    send_otp(email, otp)
    
    return jsonify({
        'status': 'success',
        'message': 'OTP sent successfully'
    }), 200

from flask_mail import Message
def send_otp(email, otp):
    import os
    msg = Message(subject='Request for OTP Forgot Password', 
                  sender=os.getenv('MAIL_USERNAME'), 
                  recipients=[email])

    msg.body = f"""
    Your verification code is:

    {otp}

    This code expires in 5 minutes.
    """
    mail.send(msg)

@auth.route('/verify-otp', methods=['POST'])
def verify_otp():
    data = request.get_json()
    email = data.get('email')
    otp = data.get('otp')

    if not email or not otp:
        return jsonify({
            'status': 'error',
            'message': 'Email and OTP are required'
        }), 400

    if email not in temp_otp_store or temp_otp_store[email]['otp'] != otp:
        return jsonify({
            'status': 'error',
            'message': 'Invalid OTP'
        }), 400

    from datetime import datetime
    if datetime.utcnow() > temp_otp_store[email]['expiry']:
        return jsonify({
            'status': 'error',
            'message': 'OTP has expired'
        })
    
    if not User.query.filter_by(email=email).first():
        return jsonify({
            'status': 'error',
            'message': 'Email does not exist'
        })
    
    del temp_otp_store[email]

    return jsonify({
        'status': 'success',
        'message': 'OTP verified successfully'
    }), 200

@auth.route('/change-password', methods=['POST'])
def change_password():
    data = request.get_json()
    email = data.get('email')
    new_password = data.get('password')

    if not email or not new_password:
        return jsonify({
            'status': 'error',
            'message': 'Email and new password are required'
        }), 400

    user = User.query.filter_by(email=email).first()
    if not user:
        return jsonify({
            'status': 'error',
            'message': 'Email does not exist'
        }), 404

    user.password = bcrypt.generate_password_hash(new_password).decode('utf-8')
    database.session.commit()

    return jsonify({
        'status': 'success',
        'message': 'Password changed successfully'
    }), 200

@auth.route('/profile/patient/<int:id>', methods=['GET'])
@jwt_required()
def get_profile(id):

    try:
        user = User.query.get(id)

        if not user:
            return jsonify({
                'status': 'error',
                'message': 'User not found'
            }), 404

        patient = Patient.query.filter_by(user_id=id).first()

        if not patient:
            return jsonify({
                'status': 'error',
                'message': 'Patient profile not found'
            }), 404

        return jsonify({
            'status': 'success',

            'profile': {
                'user_id': user.id,
                'email': user.email,
                'role': user.role,
                'is_profile_complete': user.is_profile_complete,

                'first_name': patient.first_name,
                'middle_name': patient.middle_name,
                'last_name': patient.last_name,
                'full_name': patient.full_name,
                'suffix': patient.suffix,

                'date_of_birth': patient.date_of_birth.isoformat(),
                'age': patient.age,
                'sex': patient.sex,
                'civil_status': patient.civil_status,
                'nationality': patient.nationality,
                'religion': patient.religion,

                'mobile_number': patient.mobile_number,
                'email_address': patient.email_address,
                'address': patient.address,

                'blood_type': patient.blood_type,

                'height': str(patient.height) if patient.height else None,
                'weight': str(patient.weight) if patient.weight else None,

                'pwd_or_senior_citizen': patient.pwd_or_senior_citizen,

                'known_allergies': patient.known_allergies,
                'medical_conditions': patient.medical_conditions,

                'emergency_contact_name': patient.emergency_contact_name,
                'emergency_contact_number': patient.emergency_contact_number,
                'emergency_contact_relationship': patient.emergency_contact_relationship,
                'emergency_contact_landline_number': patient.emergency_contact_landline_number
            }
        }), 200

    except Exception as e:
        return jsonify({
            'status': 'error',
            'message': str(e)
        }), 500

@auth.route('/profile/doctor/<int:id>', methods=['GET'])
@jwt_required()
def get_doctor_profile(id):

    try:
        user = User.query.get(id)

        if not user:
            return jsonify({
                'status': 'error',
                'message': 'User not found'
            }), 404

        doctor = Doctor.query.filter_by(user_id=id).first()

        if not doctor:
            return jsonify({
                'status': 'error',
                'message': 'Doctor profile not found'
            }), 404

        return jsonify({
            'status': 'success',

            'profile': {
                'user_id': user.id,
                'email': user.email,
                'role': user.role,
                'is_profile_complete': user.is_profile_complete,

                'first_name': doctor.first_name,
                'middle_name': doctor.middle_name,
                'last_name': doctor.last_name,
                'full_name': doctor.full_name,

                'gender': doctor.gender,
                'date_of_birth': doctor.date_of_birth.isoformat(),
                'contact_number': doctor.contact_number,

                'license_number': doctor.license_number,

                'specialization': doctor.specialization,
                'department': doctor.department,
                'years_of_experience': doctor.years_of_experience
            }
        }), 200

    except Exception as e:
        return jsonify({
            'status': 'error',
            'message': str(e)
        }), 500
    

