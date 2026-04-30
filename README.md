git clone https://github.com/MehranKheiri/ecodash-v2-vanillajs.git
cd ecodash-v2-vanillajs

python -m venv venv
venv\Scripts\activate

pip install -r requirements.txt
streamlit run app.py

cd ecodash-v2-vanillajs/mock_site
python -m http.server 8000
