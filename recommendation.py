import pandas as pd
from sklearn.feature_extraction.text import CountVectorizer
from sklearn.metrics.pairwise import cosine_similarity

# Load dataset
movies = pd.read_csv("movies.csv")

# Replace missing values
movies["genres"] = movies["genres"].fillna("")

# Convert genres to vectors
cv = CountVectorizer(tokenizer=lambda x: x.split("|"))
matrix = cv.fit_transform(movies["genres"])

# Calculate similarity
similarity = cosine_similarity(matrix)

# Recommendation function
def recommend(movie_name):

    movie_index = movies[movies["title"].str.contains(movie_name, case=False)].index[0]

    distances = similarity[movie_index]

    movie_list = sorted(
        list(enumerate(distances)),
        reverse=True,
        key=lambda x: x[1]
    )[1:6]

    print("\nRecommended Movies:\n")

    for i in movie_list:
        print(movies.iloc[i[0]].title)


# User input
movie = input("Enter movie name: ")

recommend(movie)