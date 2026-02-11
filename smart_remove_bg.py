from PIL import Image
import os
import math

brain_dir = "/Users/irham/.gemini/antigravity/brain/bcb82790-1f56-4268-b581-6c16d400cb05"
target_dir = "assets/images/goals"

files = [
    ("icon_rainy_day_3d_1770093622285.png", "rainy_day.png"),
    ("icon_uni_fund_3d_1770093636603.png", "uni_fund.png"),
    ("icon_holiday_3d_1770093652205.png", "holiday.png"),
    ("icon_house_3d_1770093667409.png", "house.png"),
    ("icon_rocket_3d_1770093681698.png", "rocket.png")
]

def smart_flood_alpha(source_path, target_path):
    print(f"Processing {source_path}...", flush=True)
    try:
        if not os.path.exists(source_path):
            print(f"Error: Source not found {source_path}", flush=True)
            return

        img = Image.open(source_path).convert("RGBA")
        width, height = img.size
        pixels = img.load()
        
        # Sample background from top-left
        bg_r, bg_g, bg_b, _ = pixels[0, 0]
        bg_color = (bg_r, bg_g, bg_b)
        print(f"Bg color: {bg_color}", flush=True)

        visited = set()
        queue = []
        corners = [(0, 0), (width-1, 0), (0, height-1), (width-1, height-1)]
        for x, y in corners:
            queue.append((x, y))
            visited.add((x, y))
            
        # Tolerance from the SAMPLED background color
        # 40 is usually enough for compression artifacts, but studio lighting might need more gradient handling
        # But we use flood fill, so we can be tighter on the start and looser on the walk
        max_dist = 50.0 

        while queue:
            x, y = queue.pop(0)
            r, g, b, a = pixels[x, y]
            
            # Distance from SAMPLED background
            dist = math.sqrt((bg_r-r)**2 + (bg_g-g)**2 + (bg_b-b)**2)
            
            if dist < max_dist:
                # Alpha fade
                factor = (dist / max_dist) 
                new_alpha = int(255 * (factor ** 2.5))
                pixels[x, y] = (r, g, b, min(a, new_alpha))
                
                for dx, dy in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
                    nx, ny = x + dx, y + dy
                    if 0 <= nx < width and 0 <= ny < height:
                        if (nx, ny) not in visited:
                            nr, ng, nb, _ = pixels[nx, ny]
                            # Neighbors check:
                            # 1. Neighbor close to BG?
                            ndist = math.sqrt((bg_r-nr)**2 + (bg_g-ng)**2 + (bg_b-nb)**2)
                            # 2. Neighbor close to current pixel? (Gradient continuity)
                            diff = math.sqrt((r-nr)**2 + (g-ng)**2 + (b-nb)**2)

                            if ndist < max_dist + 30 or diff < 20: 
                                visited.add((nx, ny))
                                queue.append((nx, ny))

        img.save(target_path, "PNG")
        print(f"Saved {target_path}", flush=True)

    except Exception as e:
        print(f"Exception processing {source_path}: {e}", flush=True)

for src, dest in files:
    smart_flood_alpha(os.path.join(brain_dir, src), os.path.join(target_dir, dest))
