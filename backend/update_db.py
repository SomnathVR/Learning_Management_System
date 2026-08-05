import psycopg2
from psycopg2 import sql

def update_database():
    try:
        conn = psycopg2.connect(
            dbname="lms_db",
            user="postgres",
            password="12345678",
            host="localhost",
            port="5432"
        )
        conn.autocommit = True
        cursor = conn.cursor()
        
        # Add columns if they don't exist
        columns_to_add = [
            "video_path VARCHAR",
            "pdf_path VARCHAR",
            "ppt_path VARCHAR"
        ]
        
        for col in columns_to_add:
            try:
                cursor.execute(f"ALTER TABLE courses ADD COLUMN {col}")
                print(f"Successfully added column {col}")
            except psycopg2.errors.DuplicateColumn:
                print(f"Column {col} already exists")
            
        cursor.close()
        conn.close()
        print("Database update complete!")
    except Exception as e:
        print(f"Error updating database: {e}")

if __name__ == "__main__":
    update_database()
