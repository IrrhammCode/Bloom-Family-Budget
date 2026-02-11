from PIL import Image
import os

brain_dir = "/Users/irham/.gemini/antigravity/brain/bcb82790-1f56-4268-b581-6c16d400cb05"
target_dir = "assets/images/goals"

# Only these two were generated with black background
files = [
    ("icon_rainy_day_black_1770095033750.png", "rainy_day.png"),
    ("icon_uni_fund_black_1770095050389.png", "uni_fund.png")
]

def remove_black_bg(source_path, target_path):
    print(f"Processing {source_path}...")
    try:
        img = Image.open(source_path).convert("RGBA")
        datas = img.getdata()
        newData = []
        
        # Threshold for "Black"
        threshold = 30
        
        for item in datas:
            # If black (r,g,b < threshold)
            if item[0] < threshold and item[1] < threshold and item[2] < threshold:
                newData.append((0, 0, 0, 0)) # Transparent
            else:
                newData.append(item)

        img.putdata(newData)
        img.save(target_path, "PNG")
        print(f"Saved clean icon to {target_path}")
        
    except Exception as e:
        print(f"Error: {e}")

for src, dest in files:
    remove_black_bg(os.path.join(brain_dir, src), os.path.join(target_dir, dest))
