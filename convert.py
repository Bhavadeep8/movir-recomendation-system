import pandas as pd

# Load TSV files
basics = pd.read_csv("title.basics.tsv", sep="\t", low_memory=False)
ratings = pd.read_csv("title.ratings.tsv", sep="\t")

print("Files loaded...")

# Keep only movies
basics = basics[basics['titleType'] == 'movie']

# Remove missing genres
basics = basics[basics['genres'] != '\\N']

# Merge both files
data = pd.merge(basics, ratings, on="tconst")

# Select required columns
data = data[['primaryTitle', 'genres', 'averageRating']]

# Rename columns
data.columns = ['title', 'genre', 'rating']

# Take small sample (VERY IMPORTANT)
data = data.head(100)

# Fix genre (take only first genre)
data['genre'] = data['genre'].apply(lambda x: x.split(',')[0])

# Add placeholder image
data['image'] = "https://via.placeholder.com/300x400"

# Save JSON
data.to_json("movies.json", orient="records", indent=4)

print("✅ movies.json created successfully!")