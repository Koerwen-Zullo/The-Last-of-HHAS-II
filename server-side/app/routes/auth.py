from flask import Blueprint, request, jsonify
from flask_jwt_extended import create_access_token, get_jwt_identity, jwt_required
from app import database, bcrypt
from ..schema import User, Patient, Doctor, Admin, PatientAppointment, PatientRecord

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
    database.session.commit()
    
    return jsonify({
        'status' :"success",
        'message': 'Registered user successfully!',
        'user_id' : new_user.id,
        'role' : new_user.role,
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
        'role' : user.role,
        'token' : token,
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
@auth.route('/register/patient-information', methods=['POST'])
def patient_information():
    data = request.get_json()

    user_id = data.get('user_id')
    first_name = data.get('first_name')
    last_name = data.get('last_name')
    dob_str = data.get('date_of_birth')
    age = data.get('age')
    sex = data.get('sex')
    civil_status = data.get('civil_status')
    nationality = data.get('nationality')
    religion = data.get('religion')
    mobile_number = data.get('mobile_number')
    email_address = data.get('email_address')
    address = data.get('address')

    required_fields = [first_name, last_name, dob_str, age, sex, civil_status, 
                           nationality, religion, mobile_number, email_address, address]
    
    if not all(required_fields):
            return jsonify({
                'status': 'error', 
                'message': 'Missing required medical or personal fields'
                }), 400
    
    user = User.query.filter_by(email=email_address).first()

    if user:
        return jsonify({
            'status' : 'error',
            'message' : 'Email address already taken'
        }), 400
    
    from datetime import datetime
    date_of_birth = datetime.strptime(dob_str, '%Y-%m-%d').date()
    

    patient_information = Patient(
            user_id=user_id,
            first_name=first_name,
            middle_name=data.get('middle_name', 'N/A'),
            last_name=last_name,
            suffix=data.get('suffix', 'N/A'),
            date_of_birth=date_of_birth,
            age=age,
            sex=sex,
            civil_status=civil_status,
            nationality=nationality,
            religion=religion,
            mobile_number=mobile_number,
            email_address=email_address,
            address=address,
            blood_type=data.get('blood_type'),
            height=data.get('height'),
            weight=data.get('weight'),
            pwd_or_senior_citizen=data.get('pwd_or_senior_citizen', False),
            known_allergies=data.get('known_allergies', 'None'),
            medical_conditions=data.get('medical_conditions', 'None'),
            emergency_contact_name=data.get('emergency_contact_name', 'None'),
            emergency_contact_number=data.get('emergency_contact_number', 'None'),
            emergency_contact_relationship=data.get('emergency_contact_relationship', 'None'),
            emergency_contact_landline_number=data.get('emergency_contact_landline_number', 'None')
        )
    print(patient_information)
    
    database.session.add(patient_information)
    
    user = User.query.get(user_id)

    user.is_profile_complete = True

    database.session.commit()

    return jsonify({
        'status' : 'success',
        'message' : 'Filled out information succesfully',
        'is_profile_complete' : True
    }), 202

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
    new_doctor = User(
        email=email, 
        password=hashed_password, 
        role="doctor",
        is_profile_complete = False
    )
    
    database.session.add(new_doctor)
    database.session.commit()
    
    return jsonify({
        'status' :"success",
        'message': 'Registered user successfully!',
        'user_id' : new_doctor.id,
        'role' : new_doctor.role,
        'is_profile_complete': new_doctor.is_profile_complete
        }), 201

@auth.route('/admin/doctor-information', methods=['POST'])
def doctor_information():
    data = request.get_json()

    user_id = data.get('user_id')

    id_number = data.get('id_number')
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
        id_number = id_number,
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

@auth.route('api/get-doctors', methods=['GET'])
def get_doctors():
    doctors = Doctor.query.all()

    output = []
    for doctor in doctors:
        user = User.query.get(doctor.user_id)
        output.append({
            "id": doctor.id,
            "name": doctor.full_name,
            "specialization": doctor.specialization,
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
    
    if User.query.filter_by(email=admin_email).first():
        return jsonify({
            'status' : 'error',
            'message' : 'email already registered'
        }), 409
    
    hashed_password = bcrypt.generate_password_hash(admin_password).decode('utf-8')
    new_admin = User(
        email = admin_email,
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

    if not first_name:
        return jsonify({
            'status' : 'error',
            'message' : 'Must require atleast first name'
        }), 400
    
    admin_information = Admin(
        user_id = user_id,
        first_name = first_name,
        last_name = last_name
    )

    database.session.add(admin_information)

    user = User.query.get(user_id)
    
    user.is_profile_complete = True 

    database.session.commit()
    
    return jsonify({
        'status' : 'success',
        'message' : 'filled out admin information successfully.'
    }), 202

@auth.route('/admin/admins', methods=['GET'])
def get_admins():
    # Returns a lightweight admin list used by the Admin View Admins table.
    admins = Admin.query.order_by(Admin.id.desc()).all()

    output = []
    for admin in admins:
        user = User.query.get(admin.user_id)
        output.append({
            'id': admin.id,
            'name': f"{admin.first_name} {admin.last_name}".strip(),
            'email': user.email if user else None,
            # Placeholder until a real created/joined date column is available.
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

    patient_appointments = PatientAppointment.query.filter_by(doctor_id=doctor.id).all()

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
    ]

    return jsonify({
        'status': 'success',
        'appointments': appointments
    }), 200

@auth.route('/load-patient-appointment/<id>', methods=['GET'])
@jwt_required()
def patient_appointment(id):
    current_user_id = int(get_jwt_identity())
    doctor = Doctor.query.filter_by(user_id=current_user_id).first()

    
    if not doctor:
        return 404

    patient_appointment = PatientAppointment.query.filter_by(doctor_id=doctor.id, id=id).first()

    if not patient_appointment:
        return jsonify({
            "status": "error",
            "message": "Patient appointment not found"
        }), 404  
    return jsonify({
        'status': 'success',
        'appointment': {
            "id": patient_appointment.id,
            "user_id": patient_appointment.user_id,
            "full_name": patient_appointment.full_name,
            "appointment_date": patient_appointment.appointment_date.isoformat(),
            "date_of_birth": patient_appointment.date_of_birth.isoformat(),
            "doctor_id": patient_appointment.doctor_id,
            "appointment_type": patient_appointment.appointment_type,
            "reason_for_visit": patient_appointment.reason_for_visit
        }
    }), 200

@auth.route('/approve-appointment/<id>', methods=['GET'])
@jwt_required()
def create_appointment_record(id):

    try:
        current_user_id = int(get_jwt_identity())
        doctor = Doctor.query.filter_by(user_id=current_user_id).first()

        if not doctor:
            return jsonify({'status': 'error', 'message': 'Doctor not found'}), 404
        
        patient_appointment = PatientAppointment.query.filter_by(doctor_id=doctor.id, id=id).first()

        if not patient_appointment:
            return jsonify({'status': 'error', 'message': 'Appointment not found'}), 404
        
        return jsonify({
            'full_name': patient_appointment.full_name,
            'appointment_date': patient_appointment.appointment_date.isoformat(),
            'status': 'success'
        }), 200

    except Exception as e:
        return jsonify({
            'status': 'error',
            'message': str(e)
        }), 500  # 👈 missing this

    

    
    

