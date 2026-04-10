import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier
from sklearn.metrics import accuracy_score
import joblib

# Generate synthetic data
np.random.seed(42)
n_samples = 1000

data = {
    'frequency': np.random.uniform(100, 10000, n_samples),
    'signal_strength': np.random.uniform(-100, 0, n_samples),
    'noise': np.random.uniform(0, 100, n_samples),
    'modulation': np.random.randint(0, 3, n_samples),  # 0=AM, 1=FM, 2=PSK
    'pattern': np.random.randint(0, 3, n_samples)  # 0=sine, 1=square, 2=triangle
}

df = pd.DataFrame(data)

# Define target based on rules
def classify(row):
    if row['noise'] > 50 and row['signal_strength'] < -50:
        return 2  # HOSTILE
    elif row['frequency'] > 5000 and row['modulation'] == 2:
        return 1  # UNKNOWN
    else:
        return 0  # FRIENDLY

df['classification'] = df.apply(classify, axis=1)

# Save dataset
df.to_csv('/home/ayush-sher/Desktop/workspace/hack_proj/ml-api/data/dataset.csv', index=False)

# Train model
X = df[['frequency', 'signal_strength', 'noise', 'modulation', 'pattern']]
y = df['classification']

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

model = DecisionTreeClassifier(random_state=42)
model.fit(X_train, y_train)

# Evaluate
y_pred = model.predict(X_test)
print(f'Accuracy: {accuracy_score(y_test, y_pred)}')

# Save model
joblib.dump(model, '/home/ayush-sher/Desktop/workspace/hack_proj/ml-api/model.pkl')

print('Model trained and saved.')