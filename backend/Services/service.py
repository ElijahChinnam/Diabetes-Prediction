import joblib

outcome = ['Not Diabetic', 'Diabetic']

def predict(glucose: float, bmi: float, age: float, pregnancies: float) -> str:
    model = joblib.load('./Models/four_feature_model.pkl')
    diabetes = model.predict([[glucose, bmi, age, pregnancies]])
    return outcome[diabetes[0]]
    