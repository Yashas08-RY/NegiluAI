import csv
import datetime
from pathlib import Path
import statistics

BASE_DIR = Path(__file__).resolve().parent
DATASET_PATH = BASE_DIR / "data" / "crop_production_south_india.csv"
if not DATASET_PATH.exists():
    DATASET_PATH = BASE_DIR.parent.parent / "Crop_recommendation" / "crop_production_south_india.csv"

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
    "whole year": "Whole Year",
}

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

def get_crop_category(crop_name: str) -> str:
    clean_crop = crop_name.strip()
    for category, crops in CROP_CATEGORIES.items():
        if any(c.lower() in clean_crop.lower() for c in crops):
            return category
    return "Other Crops"

def detect_current_indian_season():
    month = datetime.datetime.now().month
    if month in [10, 11, 12, 1, 2]:
        return "Rabi", "Winter (Rabi Season: Oct - Feb)"
    elif month in [3, 4, 5]:
        return "Summer", "Summer (Zaid Season: Mar - May)"
    else:
        return "Kharif", "Monsoon (Kharif Season: Jun - Sep)"

class SeasonalCropAdvisorService:
    _instance = None

    def __init__(self, data_path=DATASET_PATH):
        self.records = []
        path_obj = Path(data_path)
        if path_obj.exists():
            with open(path_obj, mode="r", encoding="utf-8-sig") as f:
                reader = csv.DictReader(f)
                for row in reader:
                    raw_yield = row.get("Yield")
                    y_val = None
                    if raw_yield is not None and raw_yield.strip():
                        try:
                            y_val = float(raw_yield)
                        except (ValueError, TypeError):
                            y_val = None

                    raw_prod = row.get("Production")
                    p_val = None
                    if raw_prod is not None and raw_prod.strip():
                        try:
                            p_val = float(raw_prod)
                        except (ValueError, TypeError):
                            p_val = None

                    self.records.append({
                        "State_Name": (row.get("State_Name") or "").strip(),
                        "District_Name": (row.get("District_Name") or "").strip(),
                        "Season": (row.get("Season") or "").strip(),
                        "Crop": (row.get("Crop") or "").strip(),
                        "Yield": y_val,
                        "Production": p_val,
                    })

    @classmethod
    def get_instance(cls):
        if cls._instance is None:
            cls._instance = cls()
        return cls._instance

    def get_districts(self, state="Karnataka"):
        st_lower = state.lower()
        districts = {
            r["District_Name"].title()
            for r in self.records
            if r["State_Name"].lower() == st_lower and r["District_Name"]
        }
        return sorted(districts)

    def recommend(self, state="Karnataka", district=None, season=None, top_n_per_season=6):
        st_lower = state.lower()
        state_data = [r for r in self.records if r["State_Name"].lower() == st_lower]
        if not state_data:
            raise ValueError(f"State '{state}' not found.")

        if district:
            d_clean = district.strip().lower()
            district_data = [r for r in state_data if r["District_Name"].lower() == d_clean]
            if district_data:
                working_data = district_data
                location_title = f"{district.strip().title()}, {state.title()}"
                matched_district = district.strip().title()
            else:
                working_data = state_data
                location_title = f"{state.title()} (Statewide Average)"
                matched_district = "Statewide"
        else:
            working_data = state_data
            location_title = f"{state.title()} (Statewide)"
            matched_district = "Statewide"

        detected_season_key, detected_season_label = detect_current_indian_season()
        if season and season.strip():
            target_season_key = SEASON_MAPPING.get(season.strip().lower(), season.strip().title())
            season_display = f"{season.strip().title()} Season"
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
            s_data = [r for r in working_data if r["Season"] == s]
            if not s_data:
                continue

            crop_groups = {}
            for r in s_data:
                crop = r["Crop"]
                if crop not in crop_groups:
                    crop_groups[crop] = {"yields": [], "productions": [], "count": 0}
                crop_groups[crop]["count"] += 1
                if r["Yield"] is not None:
                    crop_groups[crop]["yields"].append(r["Yield"])
                if r["Production"] is not None:
                    crop_groups[crop]["productions"].append(r["Production"])

            crop_stats = []
            for crop, grp in crop_groups.items():
                if grp["count"] < 3 or not grp["yields"]:
                    continue
                med_yield = statistics.median(grp["yields"])
                avg_prod = sum(grp["productions"]) / len(grp["productions"]) if grp["productions"] else 0.0
                crop_stats.append({
                    "crop": crop,
                    "median_yield": med_yield,
                    "avg_production": avg_prod,
                    "historical_records": grp["count"],
                })

            if not crop_stats:
                continue

            y_max = max(c["median_yield"] for c in crop_stats) or 1.0
            r_max = max(c["historical_records"] for c in crop_stats) or 1.0

            for c in crop_stats:
                c["score"] = (0.6 * (c["median_yield"] / y_max)) + (0.4 * (c["historical_records"] / r_max))

            crop_stats.sort(key=lambda c: (c["score"], c["median_yield"]), reverse=True)
            ranked = crop_stats[:top_n_per_season]

            crop_list = []
            for item in ranked:
                crop_name = item["crop"]
                category = get_crop_category(crop_name)
                crop_list.append({
                    "crop": crop_name,
                    "category": category,
                    "expected_yield_tonnes_per_ha": round(float(item["median_yield"]), 2),
                    "historical_popularity_count": int(item["historical_records"])
                })

            full_calendar[s] = {
                "season_code": s,
                "display_name": season_names_map.get(s, s),
                "recommended_crops": crop_list
            }

        active_season_info = full_calendar.get(target_season_key, {
            "season_code": target_season_key,
            "display_name": season_display,
            "recommended_crops": []
        })

        return {
            "location": location_title,
            "selected_district": matched_district,
            "available_districts": self.get_districts(state=state),
            "current_detected_season": detected_season_key,
            "active_season": {
                "season_code": target_season_key,
                "season_name": season_display,
                "crops": active_season_info.get("recommended_crops", [])
            },
            "all_seasons_calendar": full_calendar
        }
