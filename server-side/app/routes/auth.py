from flask import Blueprint, request, jsonify

from app import database, bcrypt
from ..schema import User, Patient, Doctor, Admin

auth = Blueprint('auth', __name__)

@auth.route('/register', methods=['POST'])
def register():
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
            'message': 'User already exists'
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
        'message': 'registered user successfully!',
        'user_id' : new_user.id,
        'role' : new_user.role,
        'is_profile_complete': new_user.is_profile_complete
        }), 200

@auth.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    email = data.get('email')
    password = data.get('password')

    user = User.query.filter_by(email=email).first()

    if not user or not bcrypt.check_password_hash(user.password, password):
        return jsonify({
            'status': 'error',
            'message': 'invalid email or password.'
        }), 400

    return jsonify({
        'status': 'success',
        'message': 'login successful!',
        'user_id': user.id,
        'role': user.role  
    }), 200

@auth.route('/register/patient-information', methods=['POST'])
def patient_information():
    data = request.get_json()

    user_id = data.get('user_id')

    first_name = data.get('first_name')
    last_name = data.get('last_name')
    date_of_birth = data.get('date_of_birth')
    gender = data.get('gender')
    contact_number = data.get('contact_number')
    blood_type = data.get('blood_type')

    if not first_name or not last_name or not date_of_birth or not gender or not contact_number or not blood_type:
        return jsonify({
            'status' :"error",
            'message': 'Missing required fields'
        }), 400
    
    middle_name = data.get('middle_name', 'N/A')
    known_allergies = data.get('known_allergies', 'None')
    emergency_contact_name = data.get('emergency_contact_name', 'N/A')
    emergency_contact_number = data.get('emergency_contact_number', 'N/A')

    from datetime import datetime
    date_of_birth = datetime.strptime(date_of_birth, '%Y-%m-%d').date()

    patient_information = Patient(
        user_id = user_id,
        first_name = first_name,
        middle_name = middle_name,
        last_name = last_name,
        date_of_birth = date_of_birth,
        gender = gender,
        contact_number = contact_number,
        blood_type =  blood_type,
        known_allergies = known_allergies,
        emergency_contact_name = emergency_contact_name,
        emergency_contact_number = emergency_contact_number
    )

    database.session.add(patient_information)
    database.session.commit()

    return jsonify({
        'status' : 'success',
        'message' : 'filled out information succesfully'
    }), 200

