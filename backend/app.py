from flask import Flask
from flask_cors import CORS

from routes.units import units_bp
from routes.shifts import shifts_bp
from routes.workstations import workstations_bp
from routes.process import process_bp   
from routes.routes import routes_bp
from routes.products import products_bp

app = Flask(__name__)
CORS(app)

app.register_blueprint(units_bp)
app.register_blueprint(shifts_bp)
app.register_blueprint(workstations_bp)
app.register_blueprint(process_bp)      
app.register_blueprint(routes_bp)
app.register_blueprint(products_bp)

@app.route("/")
def home():
    return {"message": "Manufacturing Backend Running"}

if __name__ == "__main__":
    app.run(debug=True)