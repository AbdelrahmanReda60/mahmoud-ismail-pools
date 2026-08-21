import os
import shutil
from PIL import Image, ImageOps

def optimize_and_save(src_path, dest_base_path, max_dim=1920, quality=85):
    try:
        with Image.open(src_path) as img:
            img = ImageOps.exif_transpose(img)
            if img.mode != 'RGB':
                img = img.convert('RGB')
            
            w, h = img.size
            if max(w, h) > max_dim:
                scale = max_dim / float(max(w, h))
                new_w, new_h = int(w * scale), int(h * scale)
                img = img.resize((new_w, new_h), Image.Resampling.LANCZOS)
            
            os.makedirs(os.path.dirname(dest_base_path), exist_ok=True)
            # Save WebP
            webp_path = dest_base_path + '.webp'
            img.save(webp_path, 'WEBP', quality=quality, method=4)
            # Save optimized JPEG
            jpg_path = dest_base_path + '.jpg'
            img.save(jpg_path, 'JPEG', quality=quality, optimize=True)
            return True
    except Exception as e:
        print(f"Error processing {src_path}: {e}")
        return False

print("Starting image optimization pipeline...")

# Process Pools
pools_src = 'assets/pools'
pool_files = sorted([f for f in os.listdir(pools_src) if f.endswith('.jpg')])
for i, f in enumerate(pool_files):
    src = os.path.join(pools_src, f)
    dest = f"public/images/pools/pool_{i+1:02d}"
    optimize_and_save(src, dest, max_dim=1920)

# Process Fountains
fountains_src = 'assets/fountains'
fountain_files = sorted([f for f in os.listdir(fountains_src) if os.path.isfile(os.path.join(fountains_src, f)) and f.endswith('.jpg')])
for i, f in enumerate(fountain_files):
    src = os.path.join(fountains_src, f)
    dest = f"public/images/fountains/fountain_{i+1:02d}"
    optimize_and_save(src, dest, max_dim=1920)

# Process Mechanical
mech_src = 'assets/mechanical'
mech_files = sorted([f for f in os.listdir(mech_src) if os.path.isfile(os.path.join(mech_src, f)) and f.endswith('.jpg')])
for i, f in enumerate(mech_files):
    src = os.path.join(mech_src, f)
    dest = f"public/images/mechanical/mech_{i+1:02d}"
    optimize_and_save(src, dest, max_dim=1920)

# Process Contracting
contract_src = 'assets/contracting'
contract_files = sorted([f for f in os.listdir(contract_src) if os.path.isfile(os.path.join(contract_src, f)) and f.endswith('.jpg')])
for i, f in enumerate(contract_files):
    src = os.path.join(contract_src, f)
    dest = f"public/images/contracting/contract_{i+1:02d}"
    optimize_and_save(src, dest, max_dim=1920)

# Process Maintenance General
maint_src = 'assets/maintenance'
maint_files = sorted([f for f in os.listdir(maint_src) if os.path.isfile(os.path.join(maint_src, f)) and f.endswith('.jpg')])
for i, f in enumerate(maint_files):
    src = os.path.join(maint_src, f)
    dest = f"public/images/maintenance/maint_{i+1:02d}"
    optimize_and_save(src, dest, max_dim=1920)

# Process Before-After Projects 1 to 5
ba_base = 'assets/maintenance/before-after'
for proj in ['project1', 'project2', 'project3', 'project4', 'project5']:
    p_dir = os.path.join(ba_base, proj)
    if os.path.exists(p_dir):
        for f in os.listdir(p_dir):
            if f.endswith('.jpg'):
                src = os.path.join(p_dir, f)
                clean_name = f.replace('.jpg', '').replace(' ', '_')
                dest = f"public/images/before-after/{proj}/{clean_name}"
                optimize_and_save(src, dest, max_dim=1920)

# Hero image picks
hero_pick = 'assets/pools/IMG20260702133552.jpg'
if os.path.exists(hero_pick):
    optimize_and_save(hero_pick, 'public/images/hero/hero_main', max_dim=2560, quality=90)
hero_alt = 'assets/pools/IMG20260702122130.jpg'
if os.path.exists(hero_alt):
    optimize_and_save(hero_alt, 'public/images/hero/hero_pool', max_dim=2560, quality=90)
hero_fountain = 'assets/fountains/IMG20260510174055.jpg'
if os.path.exists(hero_fountain):
    optimize_and_save(hero_fountain, 'public/images/hero/hero_fountain', max_dim=2560, quality=90)

print("Image optimization pipeline complete!")
