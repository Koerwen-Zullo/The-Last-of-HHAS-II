from flask import Blueprint, request, jsonify

from app import database, bcrypt
from ..schema import User, Patient, Doctor, Admin

auth = Blueprint('auth', __name__)

@auth.route('/register', methods=['POST'])
def register():
    data = request.get_json()
    
    username = data.get('username')
    email = data.get('email')
    password = data.get('password')
    
    if not username or not email or not password:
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
    new_user = User(username=username, email=email, password=hashed_password)
    database.session.add(new_user)
    database.session.commit()
    
    return jsonify({
        'message': 'User created successfully'
        }), 200