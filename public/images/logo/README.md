# Logo Files

Please place your Thermasim logo files in this directory.

## Required Files:

1. **logo.svg** (or logo.png)
   - Main logo for light backgrounds
   - Recommended format: SVG (scalable)
   - Alternative: PNG at 2x resolution (e.g., 400x100px)

2. **logo-white.svg** (or logo-white.png) - Optional
   - Logo variant for dark backgrounds (footer, etc.)
   - If not provided, we'll use the main logo

## Current Usage:

The logo is currently using a placeholder "T" icon. Once you add the logo files here:
- They will appear in the header (top left)
- They will appear in the footer
- Alt text is set to "Thermasim - Thermal Compliance Specialists"

## Instructions:

1. Add your logo file(s) to this directory
2. Update the Header component at: `components/layout/Header.tsx`
3. Update the Footer component at: `components/layout/Footer.tsx`
4. Look for the placeholder logo code and replace with Image component pointing to your logo

Example code to replace placeholder:
```tsx
<Image
  src="/images/logo/logo.svg"
  alt="Thermasim - Thermal Compliance Specialists"
  width={150}
  height={40}
  priority
/>
```
