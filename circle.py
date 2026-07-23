from PIL import Image, ImageDraw

def create_circular_thumbnail(input_path, output_path):
    img = Image.open(input_path).convert("RGBA")
    
    # Make it a square first if it's not
    width, height = img.size
    min_dim = min(width, height)
    left = (width - min_dim) / 2
    top = (height - min_dim) / 2
    right = (width + min_dim) / 2
    bottom = (height + min_dim) / 2
    img = img.crop((left, top, right, bottom))
    
    # Create mask
    mask = Image.new('L', img.size, 0)
    draw = ImageDraw.Draw(mask)
    draw.ellipse((0, 0, img.size[0], img.size[1]), fill=255)
    
    # Apply mask
    output = img.copy()
    output.putalpha(mask)
    
    # Save
    output.save(output_path, 'PNG')

create_circular_thumbnail('wp-content/themes/bbcprintz/assets/img/logo.jpg', 'wp-content/themes/bbcprintz/assets/img/logo-circle.png')
