from app import create_app

app = create_app()

if __name__ == "__main__":
    with app.app_context():
        from app import database
        database.create_all()
    app.run(debug=True)