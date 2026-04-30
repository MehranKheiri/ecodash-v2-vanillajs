(function() {
    // EcoDash V2 Widget (Small Inline Window)
    
    document.addEventListener("DOMContentLoaded", function() {
        const container = document.getElementById("eco-dash");
        if (!container) return; 
        
        // Fetch the live data
        fetch("live_data.json")
            .then(response => response.json())
            .then(data => {
                renderWidget(container, data);
            })
            .catch(error => {
                container.innerHTML = "<p style='color:red;'>EcoDash Widget Error: Could not load live data.</p>";
                console.error("EcoDash Error:", error);
            });
    });

    function renderWidget(container, data) {
        const m = data.metrics;
        const c = data.calculated;
        
        const html = `
            <style>
                .ed-inline-window {
                    font-family: inherit;
                    background: #ffffff;
                    border: 1px solid #e5e7eb;
                    border-radius: 16px;
                    padding: 24px;
                    box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);
                    max-width: 800px;
                    margin: 40px auto; /* Small window under main page content */
                }
                .ed-inline-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    border-bottom: 1px solid #f3f4f6;
                    padding-bottom: 16px;
                    margin-bottom: 20px;
                }
                .ed-inline-title { margin: 0; font-size: 18px; font-weight: 600; color: #1f2937; }
                .ed-inline-subtitle { font-size: 12px; color: #6b7280; }
                
                .ed-inline-grid {
                    display: grid;
                    grid-template-columns: repeat(4, 1fr);
                    gap: 16px;
                }
                .ed-inline-card {
                    background: #f9fafb;
                    padding: 16px;
                    border-radius: 12px;
                    text-align: center;
                }
                .ed-inline-val { font-size: 20px; font-weight: 700; color: #111827; }
                .ed-inline-label { font-size: 11px; color: #6b7280; text-transform: uppercase; margin-top: 4px; }
                
                .ed-inline-footer {
                    margin-top: 20px;
                    background: #f0fdf4;
                    padding: 12px 16px;
                    border-radius: 8px;
                    font-size: 13px;
                    color: #166534;
                    display: flex;
                    justify-content: space-between;
                }
                
                @media (max-width: 600px) {
                    .ed-inline-grid { grid-template-columns: repeat(2, 1fr); }
                }
            </style>
            
            <div class="ed-inline-window">
                <div class="ed-inline-header">
                    <div>
                        <h3 class="ed-inline-title">Qafqaz Cement Live Dashboard</h3>
                        <div class="ed-inline-subtitle">Real-time Environmental Transparency</div>
                    </div>
                    <div style="text-align: right;">
                        <div style="font-size: 24px; font-weight: 800; color: #166534; line-height: 1;">${c.transparency_score}</div>
                        <div style="font-size: 10px; color: #6b7280; text-transform: uppercase;">Transparency Score</div>
                    </div>
                </div>
                
                <div class="ed-inline-grid">
                    <div class="ed-inline-card">
                        <div class="ed-inline-val">${m.production_tons.toLocaleString()}</div>
                        <div class="ed-inline-label">Production (Tons)</div>
                    </div>
                    <div class="ed-inline-card">
                        <div class="ed-inline-val">${m.energy_kwh.toLocaleString()}</div>
                        <div class="ed-inline-label">Energy Use (kWh)</div>
                    </div>
                    <div class="ed-inline-card">
                        <div class="ed-inline-val">${m.aqi}</div>
                        <div class="ed-inline-label">Air Quality (AQI)</div>
                    </div>
                    <div class="ed-inline-card">
                        <div class="ed-inline-val">${m.recycling_rate}%</div>
                        <div class="ed-inline-label">Waste Recycled</div>
                    </div>
                </div>
                
                <div class="ed-inline-footer">
                    <div><strong>Carbon Footprint:</strong> ${c.carbon_footprint_tons} Tons CO₂</div>
                    <div>Equivalent to ${c.impact.cars.toLocaleString()} cars.</div>
                </div>
            </div>
        `;
        
        container.innerHTML = html;
    }
})();
