# How to Add Your Profile Picture

## Easy Steps:

1. **Prepare your image:**
   - Size: 400x400px (recommended)
   - Format: JPG or PNG
   - Name: `profile.jpg` or `profile.png`

2. **Add your image:**
   - Place your image in: `src/assets/images/`
   - Replace the existing `profile-placeholder.jpg` file
   - Make sure it's named exactly: `profile.jpg`

3. **Update the import:**
   - Open `src/components/About.jsx`
   - Change line 5 from:
     ```jsx
     import profileImage from '../assets/images/profile-placeholder.jpg';
     ```
   - To:
     ```jsx
     import profileImage from '../assets/images/profile.jpg';
     ```

4. **Done!** 
   - Your profile picture will now appear in the About section
   - If image fails to load, it will show "MS" fallback

## Pro Tips:
- Use a professional headshot with good lighting
- Solid color backgrounds work best
- Keep the file size under 500KB for faster loading
- The image will be cropped to a circle, so center your face

## Fallback:
If you don't add an image, it will show the stylish "MS" monogram instead.
