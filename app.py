import streamlit as st
import pandas as pd
import json
import os
from calculator import calculate_transparency_score, calculate_carbon_footprint, get_air_quality_status, get_environmental_impact
from demo_data import get_initial_current_data

st.set_page_config(page_title="EcoDash Admin", page_icon="🌱", layout="wide")

if 'current_data' not in st.session_state:
    st.session_state.current_data = get_initial_current_data()

def publish_data():
    """Writes the current data and calculated metrics to a JSON file for the JS Widget to consume."""
    score = calculate_transparency_score(st.session_state.current_data)
    footprint = calculate_carbon_footprint(st.session_state.current_data)
    aqi_status, aqi_desc = get_air_quality_status(st.session_state.current_data['aqi'])
    impact = get_environmental_impact(footprint)
    
    export_payload = {
        "metrics": st.session_state.current_data,
        "calculated": {
            "transparency_score": score,
            "carbon_footprint_tons": footprint,
            "aqi_status": aqi_status,
            "aqi_desc": aqi_desc,
            "impact": impact
        }
    }
    
    # Save to mock_site/live_data.json
    export_path = os.path.join("mock_site", "live_data.json")
    with open(export_path, "w") as f:
        json.dump(export_payload, f, indent=4)

st.title("🌱 EcoDash Admin Platform")

tab_admin, tab_preview = st.tabs(["⚙️ Data Entry (Admin)", "🔍 Raw Data Preview"])

with tab_admin:
    st.header("Enter Operational Data")
    st.write("Update the factory's current sustainability metrics here. Publishing will update the public JS widgets instantly.")
    
    with st.form("data_entry_form"):
        col1, col2 = st.columns(2)
        with col1:
            st.subheader("Production & Resources")
            prod = st.number_input("Production Output (tons)", min_value=0, value=st.session_state.current_data.get('production_tons', 0))
            e_kwh = st.number_input("Energy Usage (kWh)", min_value=0, value=st.session_state.current_data['energy_kwh'])
            w_m3 = st.number_input("Water Usage (m³)", min_value=0, value=st.session_state.current_data['water_m3'])
        
        with col2:
            st.subheader("Emissions & Waste")
            waste = st.number_input("Waste Generated (tons)", min_value=0, value=st.session_state.current_data['waste_tons'])
            recyc = st.number_input("Recycling Rate (%)", min_value=0, max_value=100, value=st.session_state.current_data['recycling_rate'])
            trans = st.number_input("Transport Emissions (tons CO2)", min_value=0, value=st.session_state.current_data['transport_emissions'])
            
        st.subheader("Local Environment (Air Quality)")
        col3, col4, col5 = st.columns(3)
        aqi = col3.number_input("AQI (Air Quality Index)", min_value=0, value=st.session_state.current_data.get('aqi', 0))
        pm25 = col4.number_input("PM2.5 (µg/m³)", min_value=0.0, value=float(st.session_state.current_data.get('pm25', 0)))
        pm10 = col5.number_input("PM10 (µg/m³)", min_value=0.0, value=float(st.session_state.current_data.get('pm10', 0)))
        
        submitted = st.form_submit_button("Publish Data to Public Widget", type="primary")
        if submitted:
            st.session_state.current_data = {
                'production_tons': prod,
                'energy_kwh': e_kwh,
                'water_m3': w_m3,
                'waste_tons': waste,
                'recycling_rate': recyc,
                'transport_emissions': trans,
                'aqi': aqi,
                'pm25': pm25,
                'pm10': pm10
            }
            publish_data()
            st.success("Data published successfully! The public widgets are now updated.")
            st.rerun()

with tab_preview:
    if os.path.exists(os.path.join("mock_site", "live_data.json")):
        with open(os.path.join("mock_site", "live_data.json"), "r") as f:
            st.json(json.load(f))
    else:
        st.info("No data published yet. Go to Admin tab and click Publish.")
