Terminal 1 (Admin Panel):
git clone https://github.com/MehranKheiri/ecodash-v2-vanillajs.git

cd ecodash-v2-vanillajs

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt

streamlit run app.py

Terminal 2 (Mock Website):
cd ecodash-v2-vanillajs/mock_site

python -m http.server 8000
