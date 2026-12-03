import datetime
import pandas as pd
import numpy as np

# Dataset containing South Indian historical production & yield
DATASET_PATH = "crop_production_south_india.csv"

# Season aliases mapping standard user terms to dataset season labels
SEASON_MAPPING = {
    "winter": "Rabi",
    "rabi": "Rabi",
    "monsoon": "Kharif",
    "rainy": "Kharif",
    "kharif": "Kharif",
    "summer": "Summer",
    "zaid": "Summer",
    "annual": "Whole Year",
    "perennial": "Whole Year",
    "whole year": "Whole Year"
}

# Category classification for South Indian crops
CROP_CATEGORIES = {
    "Food Grains & Millets": [
        "Rice", "Paddy", "Ragi", "Jowar", "Maize", "Bajra", "Wheat", "Small millets", "Korra"
    ],
    "Pulses": [
        "Gram", "Arhar/Tur", "Horse-gram", "Moong(Green Gram)", "Urad", 
        "Cowpea(Lobia)", "Peas & beans (Pulses)", "Other  Rabi pulses", "Other Kharif pulses"
    ],
    "Oilseeds & Cash Crops": [
        "Groundnut", "Sunflower", "Safflower", "Cotton(lint)", "Soyabean", 
        "Sesamum", "Castor seed", "Linseed", "Niger seed"
    ],
    "Vegetables, Spices & Fruits": [
        "Onion", "Potato", "Dry chillies", "Dry ginger", "Black pepper", "Garlic", 
        "Turmeric", "Coriander", "Banana", "Grapes", "Mango", "Papaya", "Citrus Fruit", "Tomato", "Brinjal"
    ],
    "Plantation & Perennial": [
        "Arecanut", "Arcanut (Processed)", "Coconut", "Sugarcane", "Cashewnut", "Cardamom", "Tobacco", "Tapioca"
    ]
}

def get_crop_category(crop_name):
    """Categorize a crop into agronomic groups."""
    clean_crop = crop_name.strip()
    for category, crops in CROP_CATEGORIES.items():
        if any(c.lower() in clean_crop.lower() for c in crops):
            return category
    return "Other Crops"

def detect_current_indian_season():
    """Detect current agricultural season based on current Indian calendar month."""
    month = datetime.datetime.now().month
    # Oct - Feb: Rabi (Winter)
    # Mar - May: Summer / Zaid
    # Jun - Sep: Kharif (Monsoon)
    if month in [10, 11, 12, 1, 2]:
        return "Rabi", "Winter (Rabi Season: Oct - Feb)"
    elif month in [3, 4, 5]:
        return "Summer", "Summer (Zaid Season: Mar - May)"
    else:
        return "Kharif", "Monsoon (Kharif Season: Jun - Sep)"

class SeasonalCropAdvisor:
    def __init__(self, data_path=DATASET_PATH):
        self.df = pd.read_csv(data_path)
        self.df['Season'] = self.df['Season'].str.strip()
        self.df['Crop'] = self.df['Crop'].str.strip()
        self.df['State_Name'] = self.df['State_Name'].str.strip()
        self.df['District_Name'] = self.df['District_Name'].str.strip()

    def recommend(self, state="Karnataka", district=None, season=None, top_n_per_season=6):
        """
        Recommends best crops for the requested season, 
        and generates a complete all-season crop calendar.
        """
        # Filter State
        state_data = self.df[self.df['State_Name'].str.lower() == state.lower()]
        if state_data.empty:
            raise ValueError(f"State '{state}' not found. Available: {self.df['State_Name'].unique().tolist()}")

        # Filter District if provided
        if district:
            district_data = state_data[state_data['District_Name'].str.lower() == district.lower()]
            if not district_data.empty:
                working_data = district_data
                location_title = f"{district.title()}, {state.title()}"
            else:
                working_data = state_data
                location_title = f"{state.title()} (District '{district}' not found, showing state average)"
        else:
            working_data = state_data
            location_title = f"{state.title()} (Statewide)"

        # Determine current / queried season
        detected_season_key, detected_season_label = detect_current_indian_season()
        if season:
            target_season_key = SEASON_MAPPING.get(season.lower(), season.title())
            season_display = f"{season.title()} Season"
        else:
            target_season_key = detected_season_key
            season_display = detected_season_label

        all_seasons = ["Rabi", "Kharif", "Summer", "Whole Year"]
        season_names_map = {
            "Rabi": "Winter (Rabi: Oct - Feb)",
            "Kharif": "Monsoon (Kharif: Jun - Sep)",
            "Summer": "Summer (Zaid: Mar - May)",
            "Whole Year": "Whole Year (Perennial & Commercial)"
        }

        full_calendar = {}

        for s in all_seasons:
            s_data = working_data[working_data['Season'] == s]
            if s_data.empty:
                continue

            # Aggregate by Crop
            crop_stats = s_data.groupby('Crop').agg(
                median_yield=('Yield', 'median'),
                avg_production=('Production', 'mean'),
                historical_records=('Crop_Year', 'count')
            ).reset_index()

            # Filter crops with valid yield and meaningful historical presence
            crop_stats = crop_stats.dropna(subset=['median_yield'])
            crop_stats = crop_stats[crop_stats['historical_records'] >= 3]

            # Composite ranking score: reliability (record count) + yield
            # Normalizing yield and popularity
            y_max = crop_stats['median_yield'].max() or 1.0
            r_max = crop_stats['historical_records'].max() or 1.0
            crop_stats['score'] = (0.6 * (crop_stats['median_yield'] / y_max)) + (0.4 * (crop_stats['historical_records'] / r_max))
            
            ranked = crop_stats.sort_values(by=['score', 'median_yield'], ascending=False).head(top_n_per_season)

            crop_list = []
            for _, row in ranked.iterrows():
                crop_name = row['Crop']
                category = get_crop_category(crop_name)
                crop_list.append({
                    "crop": crop_name,
                    "category": category,
                    "expected_yield_tonnes_per_ha": round(float(row['median_yield']), 2),
                    "historical_popularity_count": int(row['historical_records'])
                })

            full_calendar[s] = {
                "display_name": season_names_map.get(s, s),
                "recommended_crops": crop_list
            }

        # Current Active Season recommendations
        active_season_info = full_calendar.get(target_season_key, {
            "display_name": season_display,
            "recommended_crops": []
        })

        return {
            "location": location_title,
            "active_season": {
                "season_code": target_season_key,
                "season_name": season_display,
                "crops": active_season_info.get("recommended_crops", [])
            },
            "all_seasons_calendar": full_calendar
        }

def print_advisory_terminal(advisory):
    """Prints a beautiful, clean advisory table on terminal."""
    print("\n" + "=" * 70)
    print(f"   SOUTH INDIA SEASONAL CROP ADVISOR: {advisory['location'].upper()}")
    print("=" * 70)
    
    # Active Season Section
    active = advisory['active_season']
    print(f"\n[CURRENT SEASON RECOMMENDED CROPS] >> {active['season_name']} <<")
    print("-" * 70)
    print(f"{'Crop Name':<22} | {'Category':<24} | {'Expected Yield':<15}")
    print("-" * 70)
    for c in active['crops']:
        yield_str = f"{c['expected_yield_tonnes_per_ha']} T/Ha"
        print(f" {c['crop']:<21} | {c['category']:<24} | {yield_str:<15}")
    print("-" * 70)
    
    # Full Seasonal Calendar Section
    print("\n" + "=" * 70)
    print("   COMPLETE YEAR-ROUND SEASONAL CROP CALENDAR")
    print("=" * 70)
    
    for s_code, s_info in advisory['all_seasons_calendar'].items():
        print(f"\n--- {s_info['display_name']} ---")
        for i, c in enumerate(s_info['recommended_crops'], 1):
            print(f"  {i}. {c['crop']:<18} ({c['category']:<22}) - Yield: {c['expected_yield_tonnes_per_ha']} T/Ha")
    print("=" * 70)

if __name__ == "__main__":
    import argparse
    parser = argparse.ArgumentParser(description="Seasonal Crop Recommendation Advisor")
    parser.add_argument("--state", type=str, default="Karnataka", help="Indian State name")
    parser.add_argument("--district", type=str, default=None, help="District name")
    parser.add_argument("--season", type=str, default=None, help="winter/rabi, monsoon/kharif, summer")
    args = parser.parse_args()

    advisor = SeasonalCropAdvisor()
    result = advisor.recommend(state=args.state, district=args.district, season=args.season)
    print_advisory_terminal(result)
