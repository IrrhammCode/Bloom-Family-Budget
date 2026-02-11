from PIL import Image
import os
import math

source_path = "/Users/irham/.gemini/antigravity/brain/bcb82790-1f56-4268-b581-6c16d400cb05/logo_matched_bg_1770402623369.png"
target_path = "/Users/irham/Documents/code/savvy-mum/assets/images/logo-fixed.png"

def remove_bg(source, target):
    print(f"Processing {source}...", flush=True)
    try:
        img = Image.open(source).convert("RGBA")
        width, height = img.size
        pixels = img.load()
        
        # Sample background from top-left
        bg_r, bg_g, bg_b, _ = pixels[0, 0]
        print(f"Bg color: {bg_r}, {bg_g}, {bg_b}", flush=True)

        visited = set()
        queue = []
        corners = [(0, 0), (width-1, 0), (0, height-1), (width-1, height-1)]
        for x, y in corners:
            queue.append((x, y))
            visited.add((x, y))
            
        max_dist = 50.0 

        while queue:
            x, y = queue.pop(0)
            r, g, b, a = pixels[x, y]
            
            dist = math.sqrt((bg_r-r)**2 + (bg_g-g)**2 + (bg_b-b)**2)
            
            if dist < max_dist:
                factor = (dist / max_dist) 
                new_alpha = int(255 * (factor ** 2.5))
                pixels[x, y] = (r, g, b, min(a, new_alpha))
                
                for dx, dy in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
                    nx, ny = x + dx, y + dy
                    if 0 <= nx < width and 0 <= ny < height:
                        if (nx, ny) not in visited:
                            nr, ng, nb, _ = pixels[nx, ny]
                            visited.add((nx, ny))
                            queue.append((nx, ny))

        img.save(target, "PNG")
        print(f"Saved {target}", flush=True)

    except Exception as e:
        print(f"Error: {e}", flush=True)

if __name__ == "__main__":
    remove_bg(source_path, target_path)
