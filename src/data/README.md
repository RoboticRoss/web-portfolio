# Adding Your Pixel Art Assets

## How to Add Pixel Art Images

1. **Create or download pixel art images**
   - Size: Recommended 80x80 to 200x200 pixels
   - Format: PNG or GIF with transparent background
   - Style: Pixel art style that matches your aesthetic

2. **Add images to this folder**
   - Name them: `pixel-art-1.png`, `pixel-art-2.png`, `pixel-art-3.png`, etc.
   - Place them directly in the `src/data/` folder

3. **Update the import in FloatingSpheres.tsx**
   - Open `src/components/ui/FloatingSpheres.tsx`
   - At the top, add more imports:
   ```typescript
   import pixelArt1 from '../../data/pixel-art-1.png'
   import pixelArt2 from '../../data/pixel-art-2.png'
   import pixelArt3 from '../../data/pixel-art-3.png'
   ```
   
4. **Update the imageUrls array**
   - In the same file, find the line:
   ```typescript
   const imageUrls = [pixelArt1]
   ```
   - Update it to include all your images:
   ```typescript
   const imageUrls = [pixelArt1, pixelArt2, pixelArt3]
   ```

## Example: Quick Placeholder

For now, the component will work with any PNG files you add. Each floating element will randomly pick one of the images you provide.

## Resources for Free Pixel Art
- OpenGameArt.org
- Itch.io (free assets section)
- Lospec.com (palettes and tools)
- Make your own with Aseprite, Piskel, or GIMP

