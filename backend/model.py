import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns
import pickle

card = pd.read_csv(r'C:\CREDIT_CARD\credit-card-main\backend\balanced_dataset.csv')

df=pd.DataFrame(card)
df.head()

df.info()

df.dtypes

df["first"].head() #first name of the person

df["merchant"].head()


from sklearn.utils import resample

df_majority = df[df['is_fraud'] == 0]  # Assuming 'target' is the column name for 0/1
df_minority = df[df['is_fraud'] == 1]


n_minority = len(df_minority)  # Count of 1s
n_majority = int(n_minority * (70 / 30))

df_majority_downsampled = resample(df_majority, 
                                   replace=False, 
                                   n_samples=n_majority,  
                                   random_state=42)  

# Combine the two classes
df_balanced = pd.concat([df_majority_downsampled, df_minority])

# Shuffle the dataset
df_balanced = df_balanced.sample(frac=1, random_state=42).reset_index(drop=True)


df_balanced["is_fraud"].value_counts()


plt.figure(figsize=(16,8))
sns.displot(df_balanced['state'],height=8,aspect=2)
plt.show()


sns.barplot(x='gender',y='is_fraud',data=df_balanced)


df_balanced= df_balanced.drop(df_balanced.select_dtypes(include=['object']).columns, axis=1)
df_balanced.info()


cc_num=int(input("Enter cc_num : "))
amt=float(input("Enter amount : "))
zip=int(input("Enter zip : "))
lat=float(input("Enter latitude : "))
long=float(input("Enter longitude : "))
city_pop=int(input("Enter city population : "))
unix_time=int(input("Enter time : "))
merch_lat=float(input("Enter Merchant Latitude : "))
merch_long=float(input("Enter Merchant Longitude : "))


from sklearn.metrics import accuracy_score
from sklearn.preprocessing import StandardScaler
from sklearn.tree import DecisionTreeClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split

predictors=predictors = df_balanced[['cc_num', 'amt', 'zip', 'lat', 'long', 'city_pop', 'unix_time', 'merch_lat', 'merch_long']]  # Only include necessary columns
target=df_balanced['is_fraud']
X_train , X_test , Y_train , Y_test = train_test_split(predictors,target,test_size=0.20)



classifier= DecisionTreeClassifier() #instance
classifier.fit(X_train,Y_train) #fit does training of dataset
Y_pred=classifier.predict(X_test) #does the prediction
score=round(accuracy_score(Y_pred,Y_test)*100,2) #accuracy upto two decimal points
print("Accuracy = ",str(score),"%") #prints accuracy


lr=LogisticRegression()
lr.fit(X_train,Y_train)
Y_pred=lr.predict(X_test)
score=round(accuracy_score(Y_pred,Y_test)*100,2)
print("Accuracy = ",str(score),"%")


model=RandomForestClassifier()
model.fit(X_train,Y_train)
Y_pred=model.predict(X_test)
score=round(accuracy_score(Y_pred,Y_test)*100,2)
print("Accuracy = ",str(score),"%")


with open('model.pkl', 'wb') as file:
    pickle.dump(model, file)

print("Model saved as model.pkl")