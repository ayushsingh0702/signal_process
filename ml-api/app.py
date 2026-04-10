from flask import Flask, request, jsonify
import joblib
import pandas as pd
import numpy as np

app = Flask(__name__)

# Load model
model = joblib.load('model.pkl')

# Load dataset for viewing
dataset = pd.read_csv('data/dataset.csv')

@app.route('/predict', methods=['POST'])
def predict():
    data = request.get_json()
    features = np.array([[data['frequency'], data['signal_strength'], data['noise'], data['modulation'], data['pattern']]])
    prediction = model.predict(features)[0]
    probabilities = model.predict_proba(features)[0]
    confidence = max(probabilities)
    
    classes = ['FRIENDLY', 'UNKNOWN', 'HOSTILE']
    signal_type = classes[prediction]
    
    # Simple reason
    reason = f"Based on frequency {data['frequency']}, noise {data['noise']}, etc."
    
    return jsonify({
        'signal_type': signal_type,
        'confidence': confidence,
        'reason': reason
    })

@app.route('/dataset', methods=['GET'])
def get_dataset():
    return dataset.to_json(orient='records')

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)